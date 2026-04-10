import express from 'express';
import cors from 'cors';
import { sites, researchers } from './data/mock.js';

const app = express();

app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || 'http://localhost:5173'
}));

app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', version: '0.1.0' });
});

// REST API v1
app.get('/api/v1/sites', (req, res) => {
  res.status(200).json(sites);
});

app.get('/api/v1/researchers', (req, res) => {
  res.status(200).json(researchers);
});

// Placeholder for SNOMED CT query parsing
// See: src/services/snomed.js for future integration
app.post('/api/v1/parse-query', (req, res) => {
  const { query } = req.body;
  // TODO: Integrate SNOMED CT parsing logic here
  res.status(501).json({ message: 'Semantic parsing not implemented in v0.1.0' });
});

export default app;
