import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/hello/')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with ${response.status}`)
        }
        return response.json()
      })
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message))
  }, [])

  return (
    <main className="app">
      <h1>{message ?? (error ? 'Could not reach the API' : 'Loading…')}</h1>
      <p className="source">
        {error ? error : 'served by Django · rendered by React'}
      </p>
    </main>
  )
}

export default App
