import { SOCIAL_CHANNELS } from "../data/social";
import { openCookieSettings } from "../lib/analytics";
import { openWaitlistModal } from "../lib/waitlist";
import {
  AsciiEditorialShowcase,
  type FooterLinkItem,
  type FooterMetaItem,
} from "./ui/ascii-footer";

const SITE_LINKS: FooterLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "All 10 Features", href: "/features" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Use cases", href: "/use-cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "WhatsApp Calculator", href: "/tools/whatsapp-window-calculator" },
  { label: "Blog & Playbooks", href: "/blog" },
];

const LEGAL_LINKS: FooterLinkItem[] = [
  { label: "Security & Trust", href: "/security" },
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Service", href: "/legal/terms" },
  { label: "Cookie Notice", href: "/legal/cookies" },
  { label: "Data Deletion", href: "/legal/data-deletion" },
  { label: "Meta Data Use", href: "/legal/meta-data-use" },
];

const ENDPOINT_LINKS: FooterLinkItem[] = [
  { label: "llms.txt", href: "/llms.txt", staticFile: true },
  { label: "rss.xml", href: "/rss.xml", staticFile: true },
  { label: "sitemap.xml", href: "/sitemap.xml", staticFile: true },
  { label: "robots.txt", href: "/robots.txt", staticFile: true },
];

const SYSTEM_META: FooterMetaItem[] = [
  { label: "Messaging", value: "WhatsApp · Instagram API" },
  { label: "Workflows", value: "Firecrawl · Claude MCP" },
];

export function Footer() {
  const connectLinks: FooterLinkItem[] = [
    { label: "About & Contact", href: "/about" },
    { label: "Join the waitlist", href: "/about#waitlist", onClick: openWaitlistModal },
    { label: "Cookie settings", href: "/legal/cookies", onClick: openCookieSettings },
    ...SOCIAL_CHANNELS.map((item) => ({
      label: item.name,
      href: item.href,
      external: true,
    })),
    { label: "Email", href: "mailto:support@gtmsip.com" },
  ];

  return (
    <AsciiEditorialShowcase
      brandName="GTMSip"
      tagline="The AI-driven sales and social platform — Firecrawl lead scraping, Google plugins, Claude MCP and AI workflows, plus a shared WhatsApp & Instagram inbox built on official Meta business APIs."
      disclaimer="GTMSip is an independent product and is not affiliated with, endorsed, or sponsored by Meta Platforms, Inc. WhatsApp and Instagram are trademarks of Meta Platforms, Inc. Prices shown on this site are placeholders pending final packaging."
      copyrightYear={String(new Date().getFullYear())}
      siteLinks={SITE_LINKS}
      connectLinks={connectLinks}
      legalLinks={LEGAL_LINKS}
      endpointLinks={ENDPOINT_LINKS}
      systemMeta={SYSTEM_META}
      theme="auto"
    />
  );
}

export default Footer;
