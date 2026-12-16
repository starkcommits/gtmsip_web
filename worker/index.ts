/// <reference types="@cloudflare/workers-types" />
import { DurableObject } from "cloudflare:workers";
import {
  buildWaitlistCsv,
  buildWaitlistXlsx,
  type WaitlistExportRecord,
} from "./xlsx";

export interface Env {
  ASSETS: Fetcher;
  WAITLIST_DO?: DurableObjectNamespace<WaitlistStore>;
  WAITLIST_EXPORT_TOKEN?: string;
  WAITLIST_WEBHOOK_URL?: string;
}

interface WaitlistPayload {
  fullName?: unknown;
  phoneNumber?: unknown;
  email?: unknown;
  organization?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MEMORY_CACHE_KEY = "__gtmsipWaitlistFallbackStore";

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function validateWaitlistInput(raw: WaitlistPayload): {
  ok: true;
  data: {
    fullName: string;
    phoneNumber: string;
    email: string;
    organization: string;
  };
} | { ok: false; error: string } {
  const email = sanitizeString(raw.email, 254).toLowerCase();
  if (!email || !EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid work email address." };
  }

  const fullName = sanitizeString(raw.fullName, 160) || "Waitlist Subscriber";
  const organization = sanitizeString(raw.organization, 160) || "Independent";
  const phoneNumber = sanitizeString(raw.phoneNumber, 40);

  if (phoneNumber) {
    const digits = phoneNumber.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      return { ok: false, error: "Please enter a valid phone number." };
    }
  }

  return {
    ok: true,
    data: { fullName, phoneNumber, email, organization },
  };
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function readProvidedToken(request: Request, url: URL): string {
  const authHeader = request.headers.get("Authorization") ?? "";
  if (authHeader.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }
  return url.searchParams.get("token")?.trim() ?? "";
}

function getFallbackMemoryList(): WaitlistExportRecord[] {
  const g = globalThis as Record<string, unknown>;
  if (!Array.isArray(g[MEMORY_CACHE_KEY])) {
    g[MEMORY_CACHE_KEY] = [];
  }
  return g[MEMORY_CACHE_KEY] as WaitlistExportRecord[];
}

/**
 * Single-instance SQLite-backed Durable Object with an in-memory read cache.
 * Automatically provisioned on Cloudflare Free plan via `new_sqlite_classes`.
 */
export class WaitlistStore extends DurableObject {
  private memoryCache: WaitlistExportRecord[] | null = null;
  private tableInitialized = false;

  private ensureTable() {
    if (this.tableInitialized) return;
    this.ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS waitlist_entries (
        spot_number INTEGER PRIMARY KEY AUTOINCREMENT,
        id TEXT NOT NULL,
        full_name TEXT NOT NULL,
        phone_number TEXT NOT NULL DEFAULT '',
        email TEXT NOT NULL UNIQUE,
        organization TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
    this.tableInitialized = true;
  }

  private loadAll(): WaitlistExportRecord[] {
    if (this.memoryCache !== null) {
      return this.memoryCache;
    }
    this.ensureTable();
    const cursor = this.ctx.storage.sql.exec<{
      spot_number: number;
      id: string;
      full_name: string;
      phone_number: string;
      email: string;
      organization: string;
      created_at: string;
    }>(
      `SELECT spot_number, id, full_name, phone_number, email, organization, created_at
       FROM waitlist_entries
       ORDER BY spot_number ASC`,
    );
    const rows = cursor.toArray().map((row) => ({
      id: row.id,
      spotNumber: row.spot_number,
      fullName: row.full_name,
      phoneNumber: row.phone_number,
      email: row.email,
      organization: row.organization,
      createdAt: row.created_at,
    }));
    this.memoryCache = rows;
    return rows;
  }

  async getCount(): Promise<number> {
    return this.loadAll().length;
  }

  async listEntries(): Promise<WaitlistExportRecord[]> {
    return this.loadAll();
  }

  async addEntry(input: {
    fullName: string;
    phoneNumber: string;
    email: string;
    organization: string;
  }): Promise<{
    success: true;
    spotNumber: number;
    count: number;
    alreadyJoined: boolean;
    record: WaitlistExportRecord;
  }> {
    const existingList = this.loadAll();
    const existing = existingList.find((item) => item.email === input.email);
    if (existing) {
      return {
        success: true,
        spotNumber: existing.spotNumber,
        count: existingList.length,
        alreadyJoined: true,
        record: existing,
      };
    }

    const id = `lead_${Date.now()}_${crypto.randomUUID().slice(0, 8)}`;
    const createdAt = new Date().toISOString();

    this.ctx.storage.sql.exec(
      `INSERT INTO waitlist_entries (id, full_name, phone_number, email, organization, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      id,
      input.fullName,
      input.phoneNumber,
      input.email,
      input.organization,
      createdAt,
    );

    const inserted = this.ctx.storage.sql
      .exec<{ spot_number: number }>(
        `SELECT spot_number FROM waitlist_entries WHERE email = ?`,
        input.email,
      )
      .one();

    const record: WaitlistExportRecord = {
      id,
      spotNumber: inserted.spot_number,
      fullName: input.fullName,
      phoneNumber: input.phoneNumber,
      email: input.email,
      organization: input.organization,
      createdAt,
    };

    existingList.push(record);

    return {
      success: true,
      spotNumber: record.spotNumber,
      count: existingList.length,
      alreadyJoined: false,
      record,
    };
  }
}

async function getStoreStub(env: Env): Promise<DurableObjectStub<WaitlistStore> | null> {
  if (!env.WAITLIST_DO) return null;
  const id = env.WAITLIST_DO.idFromName("gtmsip-waitlist-v1");
  return env.WAITLIST_DO.get(id);
}

async function forwardToWebhook(
  webhookUrl: string,
  record: WaitlistExportRecord,
): Promise<void> {
  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    });
  } catch {
    /* Non-blocking best-effort spreadsheet sync */
  }
}

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/waitlist" || url.pathname === "/api/waitlist/") {
      if (request.method === "GET") {
        const stub = await getStoreStub(env);
        const count = stub ? await stub.getCount() : getFallbackMemoryList().length;
        return jsonResponse({ count });
      }

      if (request.method === "POST") {
        let body: WaitlistPayload;
        try {
          body = (await request.json()) as WaitlistPayload;
        } catch {
          return jsonResponse({ error: "Invalid JSON payload." }, 400);
        }

        const parsed = validateWaitlistInput(body);
        if (!parsed.ok) {
          return jsonResponse({ error: parsed.error }, 400);
        }

        const stub = await getStoreStub(env);
        if (stub) {
          const result = await stub.addEntry(parsed.data);
          if (!result.alreadyJoined && env.WAITLIST_WEBHOOK_URL) {
            ctx.waitUntil(forwardToWebhook(env.WAITLIST_WEBHOOK_URL, result.record));
          }
          return jsonResponse({
            success: true,
            spotNumber: result.spotNumber,
            count: result.count,
            alreadyJoined: result.alreadyJoined,
            storage: "cloudflare-do-sqlite",
          });
        }

        // Isolate in-memory fallback when no Durable Object binding is configured
        const fallback = getFallbackMemoryList();
        const existing = fallback.find((item) => item.email === parsed.data.email);
        if (existing) {
          return jsonResponse({
            success: true,
            spotNumber: existing.spotNumber,
            count: fallback.length,
            alreadyJoined: true,
            storage: "worker-memory",
          });
        }

        const record: WaitlistExportRecord = {
          id: `lead_${Date.now()}_${crypto.randomUUID().slice(0, 8)}`,
          spotNumber: fallback.length + 1,
          ...parsed.data,
          createdAt: new Date().toISOString(),
        };
        fallback.push(record);

        if (env.WAITLIST_WEBHOOK_URL) {
          ctx.waitUntil(forwardToWebhook(env.WAITLIST_WEBHOOK_URL, record));
        }

        return jsonResponse({
          success: true,
          spotNumber: record.spotNumber,
          count: fallback.length,
          alreadyJoined: false,
          storage: "worker-memory",
        });
      }

      return jsonResponse({ error: "Method not allowed." }, 405);
    }

    if (
      url.pathname === "/api/waitlist/export" ||
      url.pathname === "/api/waitlist/export/"
    ) {
      if (request.method !== "GET") {
        return jsonResponse({ error: "Method not allowed." }, 405);
      }

      const expectedToken = env.WAITLIST_EXPORT_TOKEN?.trim() ?? "";
      if (!expectedToken) {
        return jsonResponse(
          {
            error:
              "Set WAITLIST_EXPORT_TOKEN in Cloudflare Worker Secrets/Variables to enable protected waitlist Excel exports.",
          },
          503,
        );
      }

      const providedToken = readProvidedToken(request, url);
      if (!providedToken || !timingSafeEqual(providedToken, expectedToken)) {
        return jsonResponse({ error: "Unauthorized." }, 401);
      }

      const stub = await getStoreStub(env);
      const records = stub ? await stub.listEntries() : getFallbackMemoryList();
      const format = url.searchParams.get("format")?.toLowerCase();

      if (format === "json") {
        return jsonResponse({ count: records.length, entries: records });
      }

      if (format === "csv") {
        const csv = buildWaitlistCsv(records);
        return new Response(csv, {
          status: 200,
          headers: {
            "Content-Type": "text/csv; charset=utf-8",
            "Content-Disposition": 'attachment; filename="gtmsip-waitlist.csv"',
            "Cache-Control": "no-store",
          },
        });
      }

      const xlsx = buildWaitlistXlsx(records);
      return new Response(xlsx, {
        status: 200,
        headers: {
          "Content-Type":
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": 'attachment; filename="gtmsip-waitlist.xlsx"',
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname.startsWith("/api/")) {
      return jsonResponse({ error: "Not found." }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
