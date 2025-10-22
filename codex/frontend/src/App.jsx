import { useEffect, useMemo, useState } from 'react'

function App() {
  const [apiStatus, setApiStatus] = useState('checking')
  const [price, setPrice] = useState(null)
  const [prevPrice, setPrevPrice] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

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

  useEffect(() => {
    if (apiStatus !== 'online') return

    let cancelled = false

    const poll = async () => {
      try {
        const resp = await fetch('http://localhost:3000/api/bitcoin')
        if (!resp.ok) throw new Error('Resposta inválida da API')
        const json = await resp.json()
        // Backend returns flat payload with string numbers
        const raw = json?.price
        const value = raw != null ? parseFloat(raw) : null
        if (typeof value === 'number' && !Number.isNaN(value) && !cancelled) {
          setPrice((prev) => {
            setPrevPrice(prev)
            return value
          })
          setErrorMsg('')
        }
      } catch (e) {
        if (!cancelled) setErrorMsg('Falha ao obter preço.')
      }
    }

    // Initial fetch then interval
    poll()
    const id = setInterval(poll, 5000)
    return () => {
      cancelled = true
      clearInterval(id)
    }
  }, [apiStatus])

  const diff = useMemo(() => {
    if (price == null || prevPrice == null) return null
    return price - prevPrice
  }, [price, prevPrice])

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
    <div className="min-h-screen bg-background flex flex-col items-center justify-center relative p-6">
      <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-8 text-center">
        Painel Bitcoin em Tempo Real
      </h1>

      <div className="w-full max-w-xl rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="text-muted-foreground text-sm">BTC/USD</div>
          <div className="text-xs px-2 py-1 rounded bg-secondary/60 text-secondary-foreground">
            Atualização: 5s
          </div>
        </div>

        <div className="flex items-baseline gap-4">
          <div className="text-5xl font-semibold tracking-tight">
            {price != null ? price.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : '—'}
          </div>
          {diff != null && (
            <div className={`text-lg font-medium ${diff >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {diff >= 0 ? '▲' : '▼'} {Math.abs(diff).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="mt-4 text-sm text-red-500">{errorMsg}</div>
        )}

        <div className="mt-6 text-sm text-muted-foreground">
          Atualizado por polling a cada ~5s.
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-secondary/50 rounded-full backdrop-blur-sm">
        <div className={`w-3 h-3 rounded-full ${getStatusColor()} animate-pulse`}></div>
        <span className="text-sm text-muted-foreground font-medium">API Status</span>
      </div>
    </div>
  )
}

export default App
