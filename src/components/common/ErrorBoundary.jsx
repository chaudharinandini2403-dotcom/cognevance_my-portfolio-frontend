import React, { Component } from 'react';
import Container from './Container.jsx';
import Button from './Button.jsx';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

/**
 * Global React Error Boundary Component
 * Catches runtime exceptions and chunk load failures, displaying an elegant recovery UI.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary] Caught client exception:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div 
          className="error-boundary-screen"
          style={{
            minHeight: '75vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '3rem 1.5rem',
            textAlign: 'center'
          }}
        >
          <Container size="sm">
            <div 
              style={{
                background: 'var(--bg-glass, rgba(11, 41, 36, 0.75))',
                border: '1px solid rgba(214, 168, 95, 0.25)',
                borderRadius: '16px',
                padding: '3rem 2rem',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
              }}
            >
              <div 
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(239, 68, 68, 0.15)',
                  color: '#ef4444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}
              >
                <AlertTriangle size={32} />
              </div>

              <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-main, #F4EFE6)' }}>
                Something unexpected happened
              </h1>

              <p style={{ color: 'var(--text-muted, #94a3b8)', marginBottom: '2rem', lineHeight: 1.6, fontSize: '0.95rem' }}>
                A temporary client error interrupted page rendering. This is typically resolved by refreshing or returning to the home screen.
              </p>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button 
                  variant="primary" 
                  size="md" 
                  icon={<RefreshCw size={16} />}
                  onClick={this.handleReload}
                >
                  Reload Page
                </Button>
                <Button 
                  variant="secondary" 
                  size="md" 
                  icon={<Home size={16} />}
                  onClick={this.handleGoHome}
                >
                  Return to Home
                </Button>
              </div>
            </div>
          </Container>
        </div>
      );
    }

    return this.props.children;
  }
}
