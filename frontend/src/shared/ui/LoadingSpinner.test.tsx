import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LoadingSpinner from './LoadingSpinner';

describe('LoadingSpinner', () => {
  it('renders spinner with correct aria-label', () => {
    render(<LoadingSpinner />);
    expect(screen.getByLabelText('Завантаження...')).toBeInTheDocument();
  });
});
