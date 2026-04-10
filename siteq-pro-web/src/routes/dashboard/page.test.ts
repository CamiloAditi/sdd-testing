import { render, screen } from '@testing-library/svelte';
import { describe, it, expect } from 'vitest';
import Page from './+page.svelte';

describe('Dashboard Page', () => {
  it('should render the dashboard', () => {
    render(Page);
    expect(screen.getByText('Clinical Editorial')).toBeDefined();
    expect(screen.getByPlaceholderText('Search for trials, conditions, or investigators...')).toBeDefined();
    expect(screen.getByText('Trending Search Insights')).toBeDefined();
  });
});
