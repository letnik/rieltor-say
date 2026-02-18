import React from 'react';
import { render } from '@testing-library/react';
import ErrorBoundary from './ErrorBoundary';

describe('ErrorBoundary', () => {
  it('renders children when no error', () => {
    const { getByText } = render(
      <ErrorBoundary>
        <div>Test child</div>
      </ErrorBoundary>,
    );
    expect(getByText('Test child')).toBeInTheDocument();
  });
});
