import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('REST API v1', () => {
  it('should return health status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', version: '0.1.0' });
  });

  it('should return list of sites', async () => {
    const res = await request(app).get('/api/v1/sites');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty('name');
  });

  it('should return list of researchers', async () => {
    const res = await request(app).get('/api/v1/researchers');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty('fullName');
  });

  it('should return 501 for parse-query in v0.1.0', async () => {
    const res = await request(app)
      .post('/api/v1/parse-query')
      .send({ query: 'lung cancer' });
    expect(res.status).toBe(501);
  });
});
