import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    try {
      fetch('/api/client-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'ReactErrorBoundary',
          error: error?.message || String(error),
          stack: error?.stack,
          componentStack: errorInfo?.componentStack
        })
      });
    } catch (e) {}
  }

  handleClearCache = () => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {}
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#f0f0ee',
            fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
            padding: '2rem'
          }}
        >
          <div
            style={{
              maxWidth: '620px',
              width: '100%',
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '2.5rem',
              boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
              border: '1px solid #e0e0e0',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
            <h2
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#111111',
                marginBottom: '0.75rem',
                letterSpacing: '-0.5px'
              }}
            >
              Something went wrong loading this page
            </h2>
            <p
              style={{
                color: '#555555',
                fontSize: '0.95rem',
                marginBottom: '1.5rem',
                lineHeight: 1.6
              }}
            >
              {this.state.error?.message || 'An unexpected error occurred while rendering the page.'}
            </p>
            {this.state.error?.stack && (
              <pre
                style={{
                  textAlign: 'left',
                  backgroundColor: '#f8f8f8',
                  padding: '1rem',
                  borderRadius: '8px',
                  fontSize: '0.8rem',
                  maxHeight: '160px',
                  overflow: 'auto',
                  marginBottom: '1.5rem',
                  color: '#dc2626'
                }}
              >
                {this.state.error.stack}
              </pre>
            )}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={{
                  backgroundColor: '#1a1aff',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 24px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleClearCache}
                style={{
                  backgroundColor: '#111111',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 24px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer'
                }}
              >
                Clear Storage &amp; Refresh
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
