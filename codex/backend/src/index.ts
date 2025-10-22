import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import type { IncomingHttpHeaders } from 'http';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;
const API_NINJAS_KEY = process.env.API_NINJAS_KEY;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// Helper to fetch bitcoin price from API Ninjas
async function fetchBitcoinPrice() {
  if (!API_NINJAS_KEY) {
    throw new Error('Missing API_NINJAS_KEY environment variable');
  }
  const url = 'https://api.api-ninjas.com/v1/bitcoin';
  const headers: IncomingHttpHeaders = {
    'X-Api-Key': API_NINJAS_KEY,
  } as any;

  const resp = await fetch(url, { headers: headers as any });
  if (!resp.ok) {
    const body = await resp.text().catch(() => '');
    throw new Error(`Upstream error ${resp.status}: ${body}`);
  }
  const data = await resp.json();
  return data;
}

// Snapshot endpoint
app.get('/api/bitcoin', async (req: Request, res: Response) => {
  try {
    const data = await fetchBitcoinPrice();
    // Return upstream payload as-is to match expected shape
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message ?? 'unknown error' });
  }
});

// Server-Sent Events stream for real-time updates
app.get('/api/bitcoin/stream', async (req: Request, res: Response) => {
  // Set SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  let closed = false;
  req.on('close', () => {
    closed = true;
    clearInterval(intervalId);
  });

  const intervalMs = Math.max(1000, Math.min(60000, Number(req.query.interval) || 5000));

  const sendEvent = async () => {
    try {
      const data = await fetchBitcoinPrice();
      const payload = JSON.stringify({ data, timestamp: Date.now() });
      res.write(`event: price\n`);
      res.write(`data: ${payload}\n\n`);
    } catch (err: any) {
      const payload = JSON.stringify({ error: err.message ?? 'unknown error', timestamp: Date.now() });
      res.write(`event: error\n`);
      res.write(`data: ${payload}\n\n`);
    }
  };

  // Initial immediate send
  await sendEvent();
  const intervalId = setInterval(() => {
    if (!closed) {
      void sendEvent();
    }
  }, intervalMs);
});

app.use((err: Error, req: Request, res: Response, next: any) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`⚡️[server]: Server is running at http://localhost:${PORT}`);
});
