import React from 'react';
export default class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { console.error('Boundary caught:', error, info); }
  render() {
    if (this.state.hasError) return <div className="card">Something went wrong. <pre>{String(this.state.error)}</pre></div>;
    return this.props.children;
  }
}
