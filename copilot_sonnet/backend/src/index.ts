import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { bitcoinService } from './services/bitcoinService';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req: Request, res: Response) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/bitcoin', async (_req: Request, res: Response) => {
  try {
    const bitcoinData = await bitcoinService.getBitcoinPrice();
    res.json(bitcoinData);
  } catch (error) {
    console.error('Error fetching Bitcoin price:', error);
    res.status(500).json({
      error: 'Failed to fetch Bitcoin price',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

app.use((err: Error, _req: Request, res: Response, _next: any) => {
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