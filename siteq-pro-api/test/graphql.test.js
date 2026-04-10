import { describe, it, expect } from 'vitest';
import { resolvers } from '../src/graphql/resolvers.js';

describe('GraphQL Resolvers', () => {
  it('should resolve sites', () => {
    const result = resolvers.Query.sites();
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].id).toBe('SITE-001');
  });

  it('should resolve researchers', () => {
    const result = resolvers.Query.researchers();
    expect(result.length).toBeGreaterThan(0);
    expect(result[0].fullName).toBe('Dr. Elena Rodriguez');
  });

  it('should search sites by name', () => {
    const result = resolvers.Query.searchSites(null, { query: 'Anderson' });
    expect(result.length).toBe(1);
    expect(result[0].name).toContain('Anderson');
  });

  it('should search researchers by name', () => {
    const result = resolvers.Query.searchResearchers(null, { query: 'Marcus' });
    expect(result.length).toBe(1);
    expect(result[0].fullName).toContain('Marcus');
  });

  it('should return all if query is missing in search', () => {
    const result = resolvers.Query.searchSites(null, { query: '' });
    expect(result.length).toBeGreaterThan(1);
  });
});
