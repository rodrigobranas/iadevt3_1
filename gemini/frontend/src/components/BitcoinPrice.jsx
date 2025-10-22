import { useEffect, useState } from 'react'

function BitcoinPrice() {
  const [price, setPrice] = useState(null)

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const response = await fetch('http://localhost:3000/bitcoin-price')
        const data = await response.json()
        setPrice(data.price)
      } catch (error) {
        console.error('Error fetching Bitcoin price:', error)
      }
    }

    fetchPrice()
    const interval = setInterval(fetchPrice, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="text-4xl font-bold text-foreground">
      {price ? `$${price}` : 'Loading...'}
    </div>
  )
}

export default BitcoinPrice
