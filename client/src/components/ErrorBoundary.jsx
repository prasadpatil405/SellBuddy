import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-50 p-6 text-center">
          <div className="bg-red-100 p-6 rounded-full mb-6">
            <span className="text-4xl">⚠️</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-4">Something went wrong.</h1>
          <p className="text-slate-600 mb-8 max-w-md">
            The application encountered an unexpected error. Please try refreshing the page or contact support if the issue persists.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="btn-primary"
          >
            Back to Home
          </button>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
