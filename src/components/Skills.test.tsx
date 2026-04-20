import { render, screen } from '@testing-library/react';
import Skills from './Skills';
import { describe, it, expect } from 'vitest';

describe('Skills Component', () => {
  it('renders a list of skills', () => {
    render(<Skills />);
    // Add assertions based on your actual skills
    // expect(screen.getByText('JavaScript')).toBeInTheDocument();
  });
});