import { describe, it, expect } from 'vitest';
import { parseNaturalLanguageToSnomed } from '../src/services/snomed.js';
import { typeDefs } from '../src/graphql/schema.js';

describe('Services & Schema', () => {
  it('should parse natural language (stub)', async () => {
    const result = await parseNaturalLanguageToSnomed('test');
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(0);
  });

  it('should export valid typeDefs', () => {
    expect(typeof typeDefs).toBe('string');
    expect(typeDefs).toContain('type Site');
  });
});
