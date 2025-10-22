import { useEffect, useState } from 'react'
import BitcoinDashboard from './components/BitcoinDashboard'

function App() {
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    const checkApiStatus = async () => {
      try {
        const response = await fetch('http://localhost:3000/health')
        if (response.ok) {
          setApiStatus('online')
        } else {
          setApiStatus('offline')
        }
      } catch (error) {
        setApiStatus('offline')
      }
    }

    checkApiStatus()
    const interval = setInterval(checkApiStatus, 5000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = () => {
    switch (apiStatus) {
      case 'online':
        return 'bg-green-500'
      case 'offline':
        return 'bg-red-500'
      case 'checking':
        return 'bg-yellow-500'
      default:
        return 'bg-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            IA para Devs
          </h1>
          <p className="text-xl text-gray-600">
            Real-time Bitcoin Price Monitor
          </p>
        </div>
        
        <div className="flex justify-center">
          <BitcoinDashboard />
        </div>
      </div>
      
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-white/90 rounded-full backdrop-blur-sm shadow-lg">
        <div className={`w-3 h-3 rounded-full ${getStatusColor()} animate-pulse`}></div>
        <span className="text-sm text-gray-600 font-medium">API Status</span>
      </div>
    </div>
  )
}

export default App