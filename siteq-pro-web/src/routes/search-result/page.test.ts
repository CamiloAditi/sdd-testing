import { render, screen } from '@testing-library/svelte';
import { describe, it, expect } from 'vitest';
import Page from './+page.svelte';

describe('Search Results Page', () => {
  it('should render search results', () => {
    render(Page);
    expect(screen.getByText('Clinical Trial Search Results')).toBeDefined();
    expect(screen.getByText('Key Investigators')).toBeDefined();
    expect(screen.getByText('Top Institutions')).toBeDefined();
    expect(screen.getByText('Dr. Elena Rodriguez')).toBeDefined();
    expect(screen.getByText('MD Anderson Cancer Center')).toBeDefined();
  });
});
