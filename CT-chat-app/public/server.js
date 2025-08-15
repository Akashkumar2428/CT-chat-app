/**
 * CODTECH Internship Task-2: Real-time Chat Application
 * Stack: Node.js + Express + Socket.IO
 * Run: npm install && npm start
 * Visit: http://localhost:3000
 */
const path = require('path');
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  }
});

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const users = new Map(); // socket.id -> {name}

io.on('connection', (socket) => {
  // handle joining
  socket.on('join', (name) => {
    const safeName = String(name || 'Guest').substring(0, 20);
    users.set(socket.id, { name: safeName });
    socket.emit('system', `You joined as ${safeName}`);
    socket.broadcast.emit('system', `${safeName} joined the chat`);
    io.emit('users', Array.from(users.values()).map(u => u.name));
  });

  // handle chat messages
  socket.on('chat', (msg) => {
    const user = users.get(socket.id) || { name: 'Anon' };
    const message = {
      user: user.name,
      text: String(msg || '').slice(0, 500),
      time: new Date().toISOString()
    };
    io.emit('chat', message);
  });

  // typing indicators
  socket.on('typing', (isTyping) => {
    const user = users.get(socket.id);
    if (!user) return;
    socket.broadcast.emit('typing', { user: user.name, isTyping: !!isTyping });
  });

  // disconnect
  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      socket.broadcast.emit('system', `${user.name} left the chat`);
      users.delete(socket.id);
      io.emit('users', Array.from(users.values()).map(u => u.name));
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Chat server running at http://localhost:${PORT}`);
});
