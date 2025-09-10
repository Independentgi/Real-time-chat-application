# React Chat Frontend

This is the **frontend** for the Real-time Chat App built with React + Vite. It expects a WebSocket server at `ws://localhost:8080` (see the separate server code).

## Install & Run

Requirements: Node.js 16+ and npm or yarn.

```bash
cd chat-frontend
npm install
npm run dev
```

Open the URL shown by Vite (usually http://localhost:5173).

## Notes

- For demo purposes the app reconnects automatically and shows basic typing indicators.
- To test real-time with multiple users, open the app in multiple browser windows (or devices) while the WebSocket server is running.
- Server (simple Node.js + ws) is not included here; run the server provided earlier on ws://localhost:8080.
