import { Component } from 'react';
import { Link } from 'react-router-dom';

const TORN = 'polygon(0 0,100% 0,100% 94%,94% 100%,86% 95%,77% 100%,68% 94%,58% 100%,49% 95%,39% 100%,30% 94%,20% 100%,10% 95%,0 100%)';

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="page solo" style={{ clipPath: TORN }}>
        <h2>Oops, this page was torn out!</h2>
        <p>Something went wrong while reading it.</p>
        <Link to="/">Back to the index</Link>
        <footer className="turn">
          <button onClick={() => this.setState({ failed: false })}>Try again</button>
        </footer>
      </div>
    );
  }
}
