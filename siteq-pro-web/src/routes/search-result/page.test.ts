import { render, screen } from '@testing-library/svelte';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Page from './+page.svelte';
import { searchState } from '$lib/search.svelte';

vi.mock('$lib/search.svelte', () => ({
  searchState: {
    researchers: [],
    sites: [],
    loading: false,
    error: null,
    query: ''
  }
}));

describe('Search Results Page', () => {
  beforeEach(() => {
    searchState.researchers = [];
    searchState.sites = [];
    searchState.loading = false;
    searchState.error = null;
    searchState.query = '';
  });

  it('should render empty state when no results', () => {
    render(Page);
    expect(screen.getByText('Clinical Editorial')).toBeDefined();
    expect(screen.getByText('No investigators found.')).toBeDefined();
    expect(screen.getByText('No institutions found.')).toBeDefined();
  });

  it('should render search results when present', () => {
    searchState.query = 'Oncology';
    searchState.researchers = [
      { id: '1', fullName: 'Dr. Elena Rodriguez', specialty: 'Hematology-Oncology', availabilityStatus: 'Available', affiliatedSiteId: '1', expertiseCodes: [] }
    ];
    searchState.sites = [
      { id: '1', name: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX', activeTrialsCount: 88, type: 'Level A', country: 'USA', specialties: [] }
    ];

    render(Page);
    expect(screen.getByText('Search > Oncology')).toBeDefined();
    expect(screen.getByText('Dr. Elena Rodriguez')).toBeDefined();
    expect(screen.getByText('MD Anderson Cancer Center')).toBeDefined();
  });

  it('should render loading state', () => {
    searchState.loading = true;
    render(Page);
    expect(screen.getByText('Searching...')).toBeDefined();
  });

  it('should render error state', () => {
    searchState.error = 'API failure';
    render(Page);
    expect(screen.getByText('Error: API failure')).toBeDefined();
  });
});
