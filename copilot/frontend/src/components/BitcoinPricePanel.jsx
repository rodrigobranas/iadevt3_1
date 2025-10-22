import React, { useEffect, useState } from 'react';

const BitcoinPricePanel = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPrice = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:3000/bitcoin-price');
      if (!response.ok) throw new Error('Erro ao buscar preço');
      const payload = await response.json();
      setData(payload);
    } catch (err) {
      setError('Erro ao buscar preço do Bitcoin');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrice();
    const interval = setInterval(fetchPrice, 5000); // Atualiza a cada 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16, maxWidth: 340 }}>
      <h2>Preço do Bitcoin</h2>
      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {data && !loading && !error && (
        <>
          <p style={{ fontSize: 24, fontWeight: 'bold', margin: 0 }}>
            US$ {Number(data.price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p style={{ margin: '8px 0 0 0', fontSize: 14 }}>
            <span style={{ color: Number(data['24h_price_change']) >= 0 ? 'green' : 'red', fontWeight: 'bold' }}>
              {Number(data['24h_price_change']) >= 0 ? '+' : ''}{Number(data['24h_price_change']).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (
              {Number(data['24h_price_change_percent']).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)
            </span>
          </p>
          <div style={{ marginTop: 8, fontSize: 13 }}>
            <div>Máx 24h: <b>US$ {Number(data['24h_high']).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b></div>
            <div>Mín 24h: <b>US$ {Number(data['24h_low']).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b></div>
            <div>Volume 24h: <b>{Number(data['24h_volume']).toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4 })} BTC</b></div>
          </div>
        </>
      )}
    </div>
  );
};

export default BitcoinPricePanel;
