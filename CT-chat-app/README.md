# CODTECH Internship Task-2: Real-time Chat App

A minimal full‑stack chat application using **Node.js**, **Express**, and **Socket.IO**.

## Features
- Live messaging (broadcast to all connected clients)
- Join/leave notifications
- Typing indicator
- Online users list
- Simple, responsive UI

## How to run locally
1. Ensure you have **Node.js 18+** installed.
2. Extract the zip or open this folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open your browser at **http://localhost:3000**.
6. Open the URL in multiple tabs to simulate multiple users.

## Project structure
```
codtech-chat-app/
├── package.json
├── server.js
└── public/
    ├── index.html
    ├── client.js
    └── styles.css
```

## Notes
- All messages are ephemeral and in-memory; for production, persist to a DB (e.g., MongoDB or Postgres).
- Add rooms/namespaces, auth, and message history as extensions if needed.
