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
}

export class ViewErrorBoundary extends React.Component<
  ViewErrorBoundaryProps,
  ViewErrorBoundaryState
> {
  constructor(props: ViewErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ViewErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: ViewErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const { isLightTheme = false, onReturnHome } = this.props;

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
            onClick={() => this.setState({ hasError: false })}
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
              this.setState({ hasError: false });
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
