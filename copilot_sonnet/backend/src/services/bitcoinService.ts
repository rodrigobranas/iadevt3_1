import { BitcoinApiResponse, BitcoinPrice } from '../types/bitcoin';

class BitcoinService {
  private readonly apiUrl = 'https://api.api-ninjas.com/v1/bitcoin';

  async getBitcoinPrice(): Promise<BitcoinPrice> {
    const apiKey = process.env.BITCOIN_API_KEY;
    
    if (!apiKey) {
      throw new Error('Bitcoin API key not configured');
    }

    try {
      const response = await fetch(this.apiUrl, {
        method: 'GET',
        headers: {
          'X-Api-Key': apiKey,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const data = await response.json() as BitcoinApiResponse;
      
      return {
        price: data.price,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      console.error('Error fetching Bitcoin price:', error);
      throw new Error('Failed to fetch Bitcoin price');
    }
  }
}

export const bitcoinService = new BitcoinService();