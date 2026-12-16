import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BUSINESS_CONFIG } from '../../config/business';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application render error:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-[#F6F8FB] px-6 text-center text-[#0B1E45]">
          <img
            src="/assets/brand/kn-emblem.webp"
            alt={BUSINESS_CONFIG.legalName}
            width={72}
            height={53}
            className="h-14 w-auto"
          />
          <h1 className="mt-6 font-display text-2xl font-extrabold">
            Something interrupted this page
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#4A5E82]">
            Reload the page to restore the wholesale produce catalog, or contact our dispatch desk directly.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-[#153A8A] px-6 py-2.5 font-display text-sm font-bold text-white cursor-pointer"
          >
            Reload Page
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
