import { useEffect, useState } from 'react'
import { Bitcoin, RefreshCw, AlertCircle } from 'lucide-react'

function App() {
  const [bitcoinData, setBitcoinData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)

  const fetchBitcoinPrice = async () => {
    try {
      setError(null)
      const response = await fetch('http://localhost:3000/api/bitcoin')
      
      if (!response.ok) {
        throw new Error('Falha ao buscar dados do Bitcoin')
      }
      
      const data = await response.json()
      setBitcoinData(data)
      setLastUpdate(new Date())
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBitcoinPrice()
    const interval = setInterval(fetchBitcoinPrice, 10000) // Atualiza a cada 10 segundos

    return () => clearInterval(interval)
  }, [])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  const formatTime = (date) => {
    if (!date) return '--:--:--'
    return date.toLocaleTimeString('pt-BR')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-orange-200 dark:border-gray-700">
          {/* Header */}
          <div className="flex items-center justify-center mb-6">
            <Bitcoin className="w-12 h-12 text-orange-500 mr-3" />
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
              Bitcoin Monitor
            </h1>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <RefreshCw className="w-12 h-12 text-orange-500 animate-spin mb-4" />
              <p className="text-gray-600 dark:text-gray-400">Carregando dados...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
              <p className="text-red-600 dark:text-red-400 text-center">{error}</p>
              <button
                onClick={fetchBitcoinPrice}
                className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                Tentar Novamente
              </button>
            </div>
          )}

          {/* Bitcoin Data */}
          {bitcoinData && !loading && !error && (
            <div className="space-y-6">
              {/* Price Display */}
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  Preço Atual
                </p>
                <p className="text-5xl font-bold text-orange-500 mb-2">
                  {formatPrice(bitcoinData.price)}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  {bitcoinData.symbol || 'BTC'}
                </p>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 dark:border-gray-700"></div>

              {/* Last Update */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Última atualização:
                </span>
                <span className="font-medium text-gray-800 dark:text-white flex items-center">
                  <RefreshCw className="w-4 h-4 mr-1" />
                  {formatTime(lastUpdate)}
                </span>
              </div>

              {/* Auto-refresh Info */}
              <div className="bg-orange-50 dark:bg-gray-700 rounded-lg p-3 text-center">
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Atualização automática a cada 10 segundos
                </p>
              </div>

              {/* Manual Refresh Button */}
              <button
                onClick={fetchBitcoinPrice}
                className="w-full py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 font-medium"
              >
                <RefreshCw className="w-5 h-5" />
                Atualizar Agora
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App