import { Component } from 'react';
import { ErrorState } from './Feedback/Feedback';

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Unhandled application rendering error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="app-error-boundary">
          <ErrorState
            title="We hit an unexpected error"
            description="The page could not be displayed. Reload the application to try again."
            actionLabel="Reload application"
            onAction={() => window.location.reload()}
          />
        </main>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
