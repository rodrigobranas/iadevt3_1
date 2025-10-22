import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/bitcoin', async (req: Request, res: Response) => {
  try {
    const apiKey = process.env.BITCOIN_API_KEY;
    
    if (!apiKey) {
      return res.status(500).json({ 
        error: 'API key not configured',
        message: 'Bitcoin API key is missing from environment variables'
      });
    }

    const response = await fetch('https://api.api-ninjas.com/v1/bitcoin', {
      headers: {
        'X-Api-Key': apiKey
      }
    });

    if (!response.ok) {
      throw new Error(`Bitcoin API returned status ${response.status}`);
    }

    const data = await response.json();
    
    res.json({
      ...data,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching Bitcoin price:', error);
    res.status(500).json({ 
      error: 'Failed to fetch Bitcoin price',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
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