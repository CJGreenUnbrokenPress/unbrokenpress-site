/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import { Home, RotateCcw } from 'lucide-react';

interface ViewErrorBoundaryProps {
  children: React.ReactNode;
  resetKey: string;
  isLightTheme?: boolean;
  onReturnHome: () => void;
}

interface ViewErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

function isChunkLoadFailure(error: unknown): boolean {
  const text =
    error instanceof Error ? `${error.name} ${error.message}` : String(error ?? '');
  return (
    /ChunkLoadError/i.test(text) ||
    /Failed to fetch dynamically imported module/i.test(text) ||
    /Importing a module script failed/i.test(text) ||
    /error loading dynamically imported module/i.test(text)
  );
}

export class ViewErrorBoundary extends React.Component<
  ViewErrorBoundaryProps,
  ViewErrorBoundaryState
> {
  private prevRobotsContent: string | null = null;
  private injectedRobotsMeta = false;

  constructor(props: ViewErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, isChunkError: false };
  }

  static getDerivedStateFromError(error: unknown): ViewErrorBoundaryState {
    return { hasError: true, isChunkError: isChunkLoadFailure(error) };
  }

  private setNoIndexMeta(enable: boolean): void {
    if (typeof document === 'undefined' || !document.head) return;
    let meta = document.head.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (enable) {
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'robots');
        document.head.appendChild(meta);
        this.injectedRobotsMeta = true;
        this.prevRobotsContent = null;
      } else if (!this.injectedRobotsMeta && this.prevRobotsContent === null) {
        this.prevRobotsContent = meta.getAttribute('content');
      }
      meta.setAttribute('content', 'noindex, nofollow');
    } else if (meta) {
      if (this.injectedRobotsMeta) {
        meta.remove();
      } else if (this.prevRobotsContent !== null) {
        meta.setAttribute('content', this.prevRobotsContent);
      }
      this.injectedRobotsMeta = false;
      this.prevRobotsContent = null;
    }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    this.setNoIndexMeta(true);
    console.error('[ViewErrorBoundary] Caught view render error:', error, info);
    if (typeof window !== 'undefined' && isChunkLoadFailure(error)) {
      try {
        const lastReload = Number(
          window.sessionStorage.getItem('unbroken_chunk_reload') || '0'
        );
        if (Date.now() - lastReload > 15_000) {
          window.sessionStorage.setItem('unbroken_chunk_reload', String(Date.now()));
          window.location.reload();
        }
      } catch {
        // Ignore storage restrictions
      }
    }
  }

  componentDidUpdate(
    prevProps: ViewErrorBoundaryProps,
    prevState: ViewErrorBoundaryState
  ): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, isChunkError: false });
      return;
    }
    if (prevState.hasError !== this.state.hasError) {
      this.setNoIndexMeta(this.state.hasError);
    }
  }

  componentWillUnmount(): void {
    if (this.state.hasError || this.injectedRobotsMeta) {
      this.setNoIndexMeta(false);
    }
  }

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { isLightTheme = false, onReturnHome } = this.props;
    const { isChunkError } = this.state;

    return (
      <section
        role="alert"
        className={`mx-auto my-16 max-w-xl rounded-lg border p-8 text-center ${
          isLightTheme
            ? 'border-slate-200 bg-white text-slate-900 shadow-sm'
            : 'border-amber-500/30 bg-[#12141B] text-zinc-100'
        }`}
      >
        <p
          className={`font-mono text-xs font-semibold tracking-[0.16em] uppercase ${
            isLightTheme ? 'text-emerald-700' : 'text-amber-400'
          }`}
        >
          Unbroken Press Recovery
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold">
          This wing hit a snag while loading
        </h2>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            isLightTheme ? 'text-slate-600' : 'text-zinc-300'
          }`}
        >
          Nothing was lost. Retry this page or head back to the Unbroken Press main hall.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (isChunkError && typeof window !== 'undefined') {
                window.location.reload();
                return;
              }
              this.setState({ hasError: false, isChunkError: false });
            }}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              isLightTheme
                ? 'bg-[#047857] text-white hover:bg-[#065F46]'
                : 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry Page</span>
          </button>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false, isChunkError: false });
              if (
                typeof window !== 'undefined' &&
                (isChunkError || window.location.pathname === '/')
              ) {
                window.location.assign('/');
                return;
              }
              onReturnHome();
            }}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              isLightTheme
                ? 'border-slate-300 text-slate-800 hover:bg-slate-100'
                : 'border-white/15 text-zinc-200 hover:bg-white/10'
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return Home</span>
          </button>
        </div>
      </section>
    );
  }
}
