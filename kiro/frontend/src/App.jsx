import { useEffect, useState } from 'react'
import { Button } from './components/ui/button'

function App() {
  const [bitcoinData, setBitcoinData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)

  const fetchBitcoinPrice = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('http://localhost:3000/api/bitcoin')
      const result = await response.json()

      if (result.success) {
        setBitcoinData(result.data)
        setLastUpdate(new Date(result.timestamp))
      } else {
        setError(result.error || 'Erro ao buscar dados')
      }
    } catch (err) {
      setError('Erro de conexão com o servidor')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBitcoinPrice()
    
    // Atualiza a cada 30 segundos
    const interval = setInterval(fetchBitcoinPrice, 30000)
    
    return () => clearInterval(interval)
  }, [])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'USD'
    }).format(value)
  }

  const formatTime = (date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold text-white">
            Monitor Bitcoin
          </h1>
          <p className="text-slate-400">Preço em tempo real</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 p-8 shadow-2xl">
          {loading && !bitcoinData ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
              <p className="text-slate-400 mt-4">Carregando dados...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="text-red-500 text-xl mb-4">⚠️ {error}</div>
              <Button onClick={fetchBitcoinPrice} className="bg-orange-500 hover:bg-orange-600">
                Tentar Novamente
              </Button>
            </div>
          ) : bitcoinData ? (
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-6xl font-bold text-orange-500 mb-2">
                  {formatCurrency(bitcoinData.price)}
                </div>
                <div className="text-slate-400 text-sm">
                  Última atualização: {lastUpdate ? formatTime(lastUpdate) : '-'}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-slate-400 text-sm mb-1">Símbolo</div>
                  <div className="text-white text-2xl font-semibold">{bitcoinData.symbol}</div>
                </div>

                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-slate-400 text-sm mb-1">Nome</div>
                  <div className="text-white text-2xl font-semibold">{bitcoinData.name}</div>
                </div>

                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-slate-400 text-sm mb-1">Timestamp</div>
                  <div className="text-white text-lg">{new Date(bitcoinData.timestamp * 1000).toLocaleString('pt-BR')}</div>
                </div>

                <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 flex items-center justify-center">
                  <Button 
                    onClick={fetchBitcoinPrice} 
                    disabled={loading}
                    className="bg-orange-500 hover:bg-orange-600 w-full"
                  >
                    {loading ? 'Atualizando...' : '🔄 Atualizar Agora'}
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="text-center text-slate-500 text-sm">
          <p>Dados fornecidos por API Ninjas</p>
          <p className="mt-1">Atualização automática a cada 30 segundos</p>
        </div>
      </div>
    </div>
  )
}

export default App