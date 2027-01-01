import { Component, type ReactNode } from 'react';
import { Button, Notice } from '../ui/index.js';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="max-w-xl p-5 pt-10 sm:p-10">
        <Notice
          tone="error"
          title="This page stopped working"
          actions={
            <Button size="sm" variant="secondary" onClick={() => window.location.reload()}>
              Reload the page
            </Button>
          }
        >
          Your debates and notes are still saved on this device.
        </Notice>
      </div>
    );
  }
}
