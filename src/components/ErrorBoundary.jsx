import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.warn('ErrorBoundary caught an error:', error, info?.componentStack);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
          <p className="text-rose-400 font-bold text-sm">Something went wrong rendering this section.</p>
          <p className="text-slate-500 text-xs mt-1">The error has been logged.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
