import React, { useEffect, useRef, useState } from 'react'
import ChatWindow from './components/ChatWindow'

const DEFAULT_WS = 'ws://localhost:8080'

export default function App() {
  const [connected, setConnected] = useState(false)
  const wsRef = useRef(null)

  useEffect(() => {
    connect()
    return () => {
      if (wsRef.current) wsRef.current.close()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function connect() {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) return
    try {
      const ws = new WebSocket(DEFAULT_WS)
      wsRef.current = ws

      ws.addEventListener('open', () => {
        setConnected(true)
        console.log('Connected to', DEFAULT_WS)
      })

      ws.addEventListener('close', () => {
        setConnected(false)
        console.log('Disconnected. Reconnecting in 2s...')
        setTimeout(() => connect(), 2000)
      })

      ws.addEventListener('error', (err) => {
        console.error('WebSocket error', err)
        ws.close()
      })
    } catch (e) {
      console.error('Failed to connect', e)
      setTimeout(() => connect(), 2000)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Real-time Chat (React + WebSockets)</h1>
        <div className="status">Status: <span className={connected ? 'online' : 'offline'}>{connected ? 'Online' : 'Offline'}</span></div>
      </header>

      <main>
        <ChatWindow wsRef={wsRef} />
      </main>

      <footer className="app-footer">Built for CODTECH Internship — Task 2</footer>
    </div>
  )
}
