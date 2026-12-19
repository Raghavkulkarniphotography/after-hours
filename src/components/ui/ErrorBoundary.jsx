import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null }; }
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error) { console.error('[AFTER HOURS]', error); }
  render() {
    if (this.state.error) {
      if (this.props.fallback !== undefined) return this.props.fallback;
      return (
        <div className="fatal">
          <h2>Something went wrong</h2>
          <p>{this.props.message || 'The game hit an error it could not recover from.'}</p>
          <pre>{String(this.state.error?.message || this.state.error)}</pre>
          <button className="btn" onClick={() => this.props.onReset?.() || window.location.reload()}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}
