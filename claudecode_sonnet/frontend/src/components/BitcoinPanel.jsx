import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, RefreshCw, Bitcoin } from 'lucide-react';

function BitcoinPanel() {
  const [bitcoinData, setBitcoinData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchBitcoinPrice = async () => {
    try {
      setError(null);
      const response = await fetch('http://localhost:3000/api/bitcoin');

      if (!response.ok) {
        throw new Error('Failed to fetch Bitcoin price');
      }

      const data = await response.json();
      setBitcoinData(data);
      setLastUpdate(new Date());
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBitcoinPrice();
    const interval = setInterval(fetchBitcoinPrice, 10000); // Atualiza a cada 10 segundos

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

  const formatTimestamp = (timestamp) => {
    // Se for timestamp unix (número), converter para milissegundos
    const date = typeof timestamp === 'number' ? new Date(timestamp * 1000) : new Date(timestamp);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="w-full max-w-4xl mx-auto p-6">
        <div className="bg-card rounded-lg shadow-lg p-8 flex items-center justify-center">
          <RefreshCw className="w-8 h-8 animate-spin text-primary" />
          <span className="ml-3 text-lg text-muted-foreground">Carregando dados do Bitcoin...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-4xl mx-auto p-6">
        <div className="bg-card rounded-lg shadow-lg p-8 border-2 border-red-500">
          <h2 className="text-2xl font-bold text-red-500 mb-2">Erro ao carregar dados</h2>
          <p className="text-muted-foreground">{error}</p>
          <button
            onClick={fetchBitcoinPrice}
            className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <div className="bg-card rounded-lg shadow-lg p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Bitcoin className="w-10 h-10 text-orange-500" />
            <h1 className="text-3xl font-bold text-foreground">Bitcoin Monitor</h1>
          </div>
          <button
            onClick={fetchBitcoinPrice}
            className="p-2 hover:bg-secondary rounded-md transition-colors"
            title="Atualizar dados"
          >
            <RefreshCw className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Main Price Display */}
        {bitcoinData && (
          <div className="space-y-6">
            {/* Current Price */}
            <div className="bg-secondary/50 rounded-lg p-6">
              <p className="text-sm text-muted-foreground mb-2">Preço Atual (USD)</p>
              <div className="flex items-end gap-4">
                <p className="text-5xl font-bold text-foreground">
                  {formatPrice(parseFloat(bitcoinData.price))}
                </p>
                {parseFloat(bitcoinData['24h_price_change_percent']) < 0 ? (
                  <div className="flex items-center gap-1 mb-2">
                    <TrendingDown className="w-6 h-6 text-red-500" />
                    <span className="text-xl font-semibold text-red-500">
                      {bitcoinData['24h_price_change_percent']}%
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 mb-2">
                    <TrendingUp className="w-6 h-6 text-green-500" />
                    <span className="text-xl font-semibold text-green-500">
                      +{bitcoinData['24h_price_change_percent']}%
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* 24h Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* 24h Change */}
              <div className="bg-secondary/30 rounded-lg p-4">
                <p className="text-sm font-medium text-muted-foreground mb-2">Variação 24h</p>
                <p className={`text-2xl font-bold ${parseFloat(bitcoinData['24h_price_change']) < 0 ? 'text-red-500' : 'text-green-500'}`}>
                  {parseFloat(bitcoinData['24h_price_change']) > 0 ? '+' : ''}
                  {formatPrice(parseFloat(bitcoinData['24h_price_change']))}
                </p>
              </div>

              {/* 24h High */}
              <div className="bg-secondary/30 rounded-lg p-4">
                <p className="text-sm font-medium text-muted-foreground mb-2">Máxima 24h</p>
                <p className="text-2xl font-bold text-green-500">
                  {formatPrice(parseFloat(bitcoinData['24h_high']))}
                </p>
              </div>

              {/* 24h Low */}
              <div className="bg-secondary/30 rounded-lg p-4">
                <p className="text-sm font-medium text-muted-foreground mb-2">Mínima 24h</p>
                <p className="text-2xl font-bold text-red-500">
                  {formatPrice(parseFloat(bitcoinData['24h_low']))}
                </p>
              </div>

              {/* 24h Volume */}
              <div className="bg-secondary/30 rounded-lg p-4">
                <p className="text-sm font-medium text-muted-foreground mb-2">Volume 24h</p>
                <p className="text-2xl font-bold text-foreground">
                  {parseFloat(bitcoinData['24h_volume']).toFixed(2)} BTC
                </p>
              </div>
            </div>

            {/* Timestamps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center text-sm text-muted-foreground bg-secondary/20 rounded-lg p-3">
                <span className="font-medium">Última atualização local:</span> {formatTimestamp(lastUpdate)}
              </div>
              <div className="text-center text-sm text-muted-foreground bg-secondary/20 rounded-lg p-3">
                <span className="font-medium">Timestamp da API:</span> {formatTimestamp(bitcoinData.timestamp)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BitcoinPanel;
