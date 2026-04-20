import { render, screen } from '@testing-library/react';
import Hero from './Hero';
import { describe, it, expect } from 'vitest';

describe('Hero Component', () => {
  it('renders without crashing', () => {
    render(<Hero />);
    // Check if the component renders successfully
    expect(screen.getByRole('heading')).toBeInTheDocument();
  });

  // You can add more specific tests here based on the content of your Hero component
});