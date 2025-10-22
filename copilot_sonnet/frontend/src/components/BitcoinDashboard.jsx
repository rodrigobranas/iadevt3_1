import { useEffect, useState } from 'react'

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

export default function BitcoinDashboard() {
  const [bitcoinData, setBitcoinData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const fetchBitcoinPrice = async () => {
    try {
      setError(null)
      const response = await fetch('http://localhost:3000/api/bitcoin')
      
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`)
      }
      
      const data = await response.json()
      setBitcoinData(data)
      setLastUpdated(new Date().toISOString())
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
      console.error('Error fetching Bitcoin price:', err)
    }
  }

  useEffect(() => {
    fetchBitcoinPrice()
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchBitcoinPrice, 30000)
    
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
          <div className="h-12 bg-gray-200 rounded w-48 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-24"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-8 max-w-md mx-auto">
        <div className="text-center">
          <div className="text-red-600 text-lg font-semibold mb-2">Error</div>
          <div className="text-red-700 mb-4">{error}</div>
          <button
            onClick={fetchBitcoinPrice}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gradient-to-br from-orange-400 to-yellow-500 rounded-xl shadow-xl p-8 max-w-md mx-auto text-white">
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-3">
            <span className="text-orange-500 text-2xl font-bold">₿</span>
          </div>
          <h2 className="text-2xl font-bold">Bitcoin Price</h2>
        </div>
        
        {bitcoinData && (
          <div className="space-y-4">
            <div className="text-4xl font-bold">
              {formatCurrency(bitcoinData.price)}
            </div>
            
            <div className="text-sm opacity-90">
              Last updated: {formatTime(lastUpdated)}
            </div>
            
            <div className="flex items-center justify-center pt-4">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
              <span className="text-sm">Live</span>
            </div>
          </div>
        )}
        
        <button
          onClick={fetchBitcoinPrice}
          className="mt-6 bg-white text-orange-500 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Refresh
        </button>
      </div>
    </div>
  )
}