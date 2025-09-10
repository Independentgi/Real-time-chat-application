import React, { useEffect, useRef, useState } from 'react'

function Message({ m }) {
  const time = m.time ? new Date(m.time).toLocaleTimeString() : ''
  if (m.type === 'system') {
    return <div className="msg system">{m.message} <span className="time">{time}</span></div>
  }
  return (
    <div className={`msg ${m.me ? 'me' : 'other'}`}>
      <div className="msg-body">
        <div className="msg-sender">{m.name || 'Anonymous'}</div>
        <div className="msg-text">{m.message}</div>
        <div className="time">{time}</div>
      </div>
    </div>
  )
}

export default function ChatWindow({ wsRef }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [name, setName] = useState('User' + Math.floor(Math.random() * 900 + 100))
  const [typing, setTyping] = useState(false)
  const typingRef = useRef(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    const ws = wsRef.current
    if (!ws) return

    const onMessage = (ev) => {
      try {
        const data = JSON.parse(ev.data)
        setMessages(prev => [...prev, data])
      } catch (e) {
        console.error('Bad message', e)
      }
    }

    ws.addEventListener('message', onMessage)

    return () => {
      ws.removeEventListener('message', onMessage)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wsRef.current])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  function sendMessage() {
    const ws = wsRef.current
    if (!ws || ws.readyState !== WebSocket.OPEN) return alert('Not connected')
    if (!input.trim()) return
    const payload = { type: 'message', name, message: input }
    ws.send(JSON.stringify(payload))
    setMessages(prev => [...prev, { ...payload, time: Date.now(), me: true }])
    setInput('')
  }

  function onKey(e) {
    if (e.key === 'Enter') sendMessage()
    if (!typingRef.current) {
      typingRef.current = true
      setTyping(true)
      const ws = wsRef.current
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'typing', name }))
      }
      setTimeout(() => {
        typingRef.current = false
        setTyping(false)
      }, 1000)
    }
  }

  return (
    <div className="chat-window">
      <div className="chat-left">
        <div className="sidebar">
          <div className="profile">Name: <input value={name} onChange={e => setName(e.target.value)} /></div>
          <div className="members">Active users: (not tracked on server)</div>
        </div>
      </div>

      <div className="chat-right">
        <div className="messages" ref={scrollRef}>
          {messages.map((m, i) => <Message key={i} m={m} />)}
        </div>

        <div className="composer">
          <input placeholder="Type a message..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKey} />
          <button onClick={sendMessage}>Send</button>
        </div>
        <div className="typing">{typing ? `${name} is typing...` : ''}</div>
      </div>
    </div>
  )
}
