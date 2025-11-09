// backend/index.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const {
  addUser,
  removeUser,
  getUser,
  getUsersInRoom,
  saveMessage,
  getMessagesForRoom,
  getAllOnlineCount
} = require('./utils/users');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' } // in prod restrict origins
});

const PORT = process.env.PORT || 5000;

// Simple REST endpoints (optional)
app.get('/', (req, res) => res.send('Realtime Chat Server is running'));
app.get('/rooms/:room/messages', (req, res) => {
  const { room } = req.params;
  res.json(getMessagesForRoom(room));
});
app.get('/online-count', (req, res) => {
  res.json({ count: getAllOnlineCount() });
});

// Socket.io connection
io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  // Join room
  socket.on('joinRoom', ({ username, room }, callback) => {
    if (!username || username.trim() === '') {
      return callback && callback({ error: 'Username required' });
    }

    addUser({ username, room, socketId: socket.id });
    socket.join(room);

    // Notify current room
    const joinMsg = saveMessage({
      username: 'Admin',
      room,
      message: `${username} has joined the room.`,
      isAdmin: true
    });

    io.to(room).emit('message', joinMsg);
    io.to(room).emit('roomData', {
      room,
      users: getUsersInRoom(room)
    });

    // also send existing past messages (optional)
    const pastMessages = getMessagesForRoom(room);
    socket.emit('pastMessages', pastMessages);

    callback && callback({ success: true });
  });

  // Receive chat message
  socket.on('sendMessage', ({ message }, callback) => {
    const user = getUser(socket.id);
    if (!user) return;

    const msg = saveMessage({
      username: user.username,
      room: user.room,
      message,
      isAdmin: false
    });

    io.to(user.room).emit('message', msg);
    callback && callback({ status: 'ok' });
  });

  // Private message: send to target socket id
  socket.on('privateMessage', ({ toSocketId, message }, callback) => {
    const user = getUser(socket.id);
    if (!user) return;
    const pm = {
      username: user.username,
      room: user.room,
      message,
      timestamp: new Date().toISOString(),
      isAdmin: false,
      private: true,
      to: toSocketId
    };
    // Save or not — your design; here we save with room=null
    saveMessage({ username: user.username + ' (private)', room: 'private', message, isAdmin: false });
    io.to(toSocketId).emit('privateMessage', pm);
    callback && callback({ status: 'delivered' });
  });

  // Admin broadcast to all rooms / users
  socket.on('adminBroadcast', ({ message }, callback) => {
    const adminMsg = saveMessage({
      username: 'Admin',
      room: 'ALL',
      message,
      isAdmin: true
    });
    io.emit('adminMessage', adminMsg);
    callback && callback({ status: 'broadcasted' });
  });

  // Disconnect
  socket.on('disconnect', () => {
    const user = removeUser(socket.id);
    if (user) {
      const leaveMsg = saveMessage({
        username: 'Admin',
        room: user.room,
        message: `${user.username} has left the room.`,
        isAdmin: true
      });
      io.to(user.room).emit('message', leaveMsg);
      io.to(user.room).emit('roomData', {
        room: user.room,
        users: getUsersInRoom(user.room)
      });
    }
    console.log('Socket disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
