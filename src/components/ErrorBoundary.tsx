import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Top-level error boundary protecting lazy routes and interactive sections
 * from uncaught runtime or chunk-load failures.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught an error:", error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col bg-white text-stone-900 dark:bg-[#07060F] dark:text-[#eef0f5]">
          <header className="border-b border-stone-200 bg-white dark:border-[#eef0f5]/[0.08] dark:bg-[#07060F]">
            <div className="container-x flex h-16 items-center justify-between">
              <a href="/" className="inline-flex items-center gap-2.5" aria-label="GTMSip home">
                <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-[8px] border border-stone-200 bg-white p-1 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28]">
                  <img
                    src="/images/symbol-light.webp"
                    alt="GTMSip"
                    width={24}
                    height={24}
                    className="h-full w-full object-contain dark:hidden"
                  />
                  <img
                    src="/images/symbol-dark.webp"
                    alt="GTMSip"
                    width={24}
                    height={24}
                    className="hidden h-full w-full object-contain dark:block"
                  />
                </span>
                <img
                  src="/images/logo-light.svg"
                  alt="GTMSip"
                  width={114}
                  height={28}
                  className="h-7 w-auto dark:hidden"
                />
                <img
                  src="/images/logo-dark.svg"
                  alt="GTMSip"
                  width={114}
                  height={28}
                  className="hidden h-7 w-auto dark:block"
                />
              </a>
              <a
                href="mailto:support@gtmsip.com"
                className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900 dark:text-[#a3a9b8] dark:hover:text-[#eef0f5]"
              >
                Contact support
              </a>
            </div>
          </header>

          <main className="flex flex-1 items-center justify-center px-5 py-12">
            <div className="card w-full max-w-xl p-7 sm:p-10">
              <span className="eyebrow">CLIENT RECOVERY · RENDER ERROR</span>
              <h1 className="mt-3 text-3xl font-medium tracking-[-0.02em] sm:text-4xl">
                Unable to load this view
              </h1>
              <p className="mt-3.5 text-[15px] leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                A temporary network hiccup or cached bundle update interrupted
                rendering. Reloading the page usually resolves this right away.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="btn-primary"
                >
                  Reload page
                </button>
                <a href="/" className="btn-secondary">
                  Back to home
                </a>
              </div>

              <p className="mt-6 border-t border-stone-200 pt-4 text-xs text-stone-500 dark:border-[#eef0f5]/[0.08] dark:text-[#7a8296]">
                Still running into issues? Email{" "}
                <a
                  href="mailto:support@gtmsip.com"
                  className="underline underline-offset-2 hover:text-stone-900 dark:hover:text-[#eef0f5]"
                >
                  support@gtmsip.com
                </a>
                .
              </p>
            </div>
          </main>
        </div>
      );
    }

    return this.props.children;
  }
}
