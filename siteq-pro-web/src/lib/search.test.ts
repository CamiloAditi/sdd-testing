import { describe, it, expect, vi, beforeEach } from 'vitest';
import { searchState, performSearch } from './search.svelte';

describe('searchState', () => {
  beforeEach(() => {
    searchState.researchers = [];
    searchState.sites = [];
    searchState.loading = false;
    searchState.error = null;
    searchState.query = '';
    vi.restoreAllMocks();
  });

  it('should update state after successful search', async () => {
    const mockData = {
      data: {
        searchResearchers: [{ id: '1', fullName: 'Dr. Test', specialty: 'Testing', availabilityStatus: 'Available' }],
        searchSites: [{ id: '1', name: 'Test Site', city: 'Test City', state: 'TS', activeTrialsCount: 5 }]
      }
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockData)
    });

    await performSearch('test query', 'http://api.test');

    expect(searchState.query).toBe('test query');
    expect(searchState.researchers).toEqual(mockData.data.searchResearchers);
    expect(searchState.sites).toEqual(mockData.data.searchSites);
    expect(searchState.loading).toBe(false);
    expect(searchState.error).toBe(null);
  });

  it('should handle fetch errors', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500
    });

    await performSearch('test query', 'http://api.test');

    expect(searchState.loading).toBe(false);
    expect(searchState.error).toBe('HTTP error! status: 500');
  });

  it('should handle GraphQL errors', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({
        errors: [{ message: 'GraphQL Error' }]
      })
    });

    await performSearch('test query', 'http://api.test');

    expect(searchState.loading).toBe(false);
    expect(searchState.error).toBe('GraphQL Error');
  });
});
