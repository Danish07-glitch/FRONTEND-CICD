import { useEffect, useState } from 'react'
import './App.css'

// Where the API lives. Production builds use .env.production
// (https://api.sayeddanishkazi.co.in). In "npm run dev" it's empty, so requests
// go to /api/... on the dev server, which proxies them to Django.
const API_URL = import.meta.env.VITE_API_URL ?? ''

function App() {
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API_URL}/api/hello/`)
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
