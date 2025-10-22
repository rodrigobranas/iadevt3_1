import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';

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

// Bitcoin price endpoint
app.get('/api/bitcoin-price', async (req: Request, res: Response) => {
  try {
    const response = await axios.get('https://api.api-ninjas.com/v1/bitcoin', {
      headers: {
        'X-Api-Key': 'kIwRwVNydIUrJzArE4LajA==xX81Zit9JC2zePiQ'
      }
    });

    const data = response.data;
    res.json({
      price: data.price,
      change: data['24h_price_change'],
      changePercent: data['24h_price_change_percent'],
      high24h: data['24h_high'],
      low24h: data['24h_low'],
      volume24h: data['24h_volume'],
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching Bitcoin price:', error);
    res.status(500).json({
      error: 'Failed to fetch Bitcoin price',
      timestamp: new Date().toISOString()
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