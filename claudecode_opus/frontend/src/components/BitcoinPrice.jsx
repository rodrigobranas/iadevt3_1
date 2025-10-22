import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, RefreshCw, Bitcoin } from 'lucide-react';

function BitcoinPrice() {
  const [bitcoinData, setBitcoinData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchBitcoinPrice = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3000/api/bitcoin-price');

      if (!response.ok) {
        throw new Error('Failed to fetch Bitcoin price');
      }

      const data = await response.json();
      setBitcoinData(data);
      setLastUpdate(new Date());
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch price immediately
    fetchBitcoinPrice();

    // Set up interval for real-time updates (every 10 seconds)
    const interval = setInterval(fetchBitcoinPrice, 10000);

    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price);
  };

  const formatTime = (date) => {
    if (!date) return '';
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date);
  };

  const getChangeIcon = () => {
    if (!bitcoinData || !bitcoinData.change) return null;

    if (bitcoinData.change >= 0) {
      return <TrendingUp className="w-5 h-5 text-green-500" />;
    } else {
      return <TrendingDown className="w-5 h-5 text-red-500" />;
    }
  };

  const getChangeColor = () => {
    if (!bitcoinData || !bitcoinData.change) return 'text-gray-500';
    return bitcoinData.change >= 0 ? 'text-green-500' : 'text-red-500';
  };

  if (loading && !bitcoinData) {
    return (
      <div className="bg-gray-900 rounded-2xl p-8 shadow-2xl border border-gray-800">
        <div className="flex items-center justify-center space-x-2">
          <RefreshCw className="w-6 h-6 animate-spin text-blue-500" />
          <span className="text-gray-300">Loading Bitcoin price...</span>
        </div>
      </div>
    );
  }

  if (error && !bitcoinData) {
    return (
      <div className="bg-gray-900 rounded-2xl p-8 shadow-2xl border border-red-900">
        <div className="text-center">
          <p className="text-red-400">Error: {error}</p>
          <button
            onClick={fetchBitcoinPrice}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Bitcoin className="w-8 h-8 text-orange-500" />
          <h2 className="text-2xl font-bold text-white">Bitcoin Price</h2>
        </div>
        <button
          onClick={fetchBitcoinPrice}
          disabled={loading}
          className={`p-2 rounded-lg transition-all ${
            loading
              ? 'bg-gray-700 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
          }`}
        >
          <RefreshCw className={`w-5 h-5 text-white ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {bitcoinData && (
        <>
          <div className="mb-6">
            <p className="text-gray-400 text-sm mb-2">Current Price</p>
            <p className="text-4xl font-bold text-white">
              {formatPrice(bitcoinData.price)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-800/50 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-1">24h Change</p>
              <div className="flex items-center space-x-2">
                {getChangeIcon()}
                <span className={`font-semibold ${getChangeColor()}`}>
                  {bitcoinData.change >= 0 ? '+' : ''}
                  {formatPrice(bitcoinData.change)}
                </span>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-1">24h Change %</p>
              <div className="flex items-center space-x-2">
                {getChangeIcon()}
                <span className={`font-semibold ${getChangeColor()}`}>
                  {bitcoinData.changePercent >= 0 ? '+' : ''}
                  {bitcoinData.changePercent}%
                </span>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-1">24h High</p>
              <div className="flex items-center">
                <span className="font-semibold text-green-400">
                  {formatPrice(bitcoinData.high24h || 0)}
                </span>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4">
              <p className="text-gray-400 text-sm mb-1">24h Low</p>
              <div className="flex items-center">
                <span className="font-semibold text-red-400">
                  {formatPrice(bitcoinData.low24h || 0)}
                </span>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-lg p-4 col-span-2">
              <p className="text-gray-400 text-sm mb-1">24h Volume (BTC)</p>
              <div className="flex items-center">
                <span className="font-semibold text-blue-400">
                  {bitcoinData.volume24h ? parseFloat(bitcoinData.volume24h).toFixed(4) : '0.0000'} BTC
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <p className="text-gray-400 text-xs text-center">
              Last updated: {formatTime(lastUpdate)}
            </p>
            <p className="text-gray-500 text-xs text-center mt-1">
              Updates every 10 seconds
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default BitcoinPrice;