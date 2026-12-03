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
        <section className="section flex min-h-[60vh] items-center justify-center">
          <div className="container-x max-w-lg text-center">
            <span className="eyebrow">Something went wrong</span>
            <h1 className="mt-4 text-3xl font-extrabold text-stone-900 dark:text-white">
              Unable to load this section
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              A temporary network or rendering error occurred. Reloading the page
              usually resolves this right away.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-primary"
              >
                Reload page
              </button>
              <a href="/" className="btn-secondary">
                Go to homepage
              </a>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
