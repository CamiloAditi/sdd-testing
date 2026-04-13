import { render, screen, fireEvent } from '@testing-library/svelte';
import { describe, it, expect, vi } from 'vitest';
import Page from './+page.svelte';

vi.mock('$env/dynamic/public', () => ({
  env: {
    PUBLIC_API_URL: 'http://localhost:4000/graphql'
  }
}));

vi.mock('$app/navigation', () => ({
  goto: vi.fn()
}));

vi.mock('$lib/search.svelte', () => ({
  performSearch: vi.fn(),
  searchState: {
    researchers: [],
    sites: [],
    loading: false,
    error: null,
    query: ''
  }
}));

describe('Dashboard Page', () => {
  it('should render the dashboard', () => {
    render(Page);
    expect(screen.getByText('Clinical Editorial')).toBeDefined();
    expect(screen.getByPlaceholderText('Search for trials, conditions, or investigators...')).toBeDefined();
    expect(screen.getByText('Trending Search Insights')).toBeDefined();
  });

  it('should trigger search on button click', async () => {
    const { performSearch } = await import('$lib/search.svelte');
    const { goto } = await import('$app/navigation');
    
    render(Page);
    
    const inputs = screen.getAllByPlaceholderText('Search for trials, conditions, or investigators...');
    const input = inputs[0];
    await fireEvent.input(input, { target: { value: 'oncology' } });
    
    const searchButtons = screen.getAllByRole('button', { name: /search/i });
    const searchButton = searchButtons[0];
    await fireEvent.click(searchButton);
    
    expect(performSearch).toHaveBeenCalledWith('oncology', 'http://localhost:4000/graphql');
    expect(goto).toHaveBeenCalledWith('/search-result');
  });
});
