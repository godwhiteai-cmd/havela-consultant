import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F8F2] text-[#202820] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#202820]/10 rounded-xl p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#075B40] mb-2">
              Havila Consultant
            </p>
            <h1 className="font-display text-2xl font-semibold text-[#064B36] mb-3">
              Unable to complete this view
            </h1>
            <p className="text-sm text-[#202820]/80 leading-relaxed mb-6">
              Something interrupted the application. Please reload the page or contact our team directly on{' '}
              <a href="tel:+2347069254293" className="font-semibold text-[#075B40] underline">
                07069254293
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-[#064B36] text-white text-sm font-semibold hover:bg-[#075B40] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
