// backend/utils/users.js
// Simple in-memory storage for users and messages

const users = []; // { username, room, socketId }
const messages = []; // { username, room, message, timestamp, isAdmin }

function addUser({ username, room, socketId }) {
  if (!username) return null;
  const user = { username, room, socketId };
  users.push(user);
  return user;
}

function removeUser(socketId) {
  const idx = users.findIndex(u => u.socketId === socketId);
  if (idx !== -1) return users.splice(idx, 1)[0];
  return null;
}

function getUser(socketId) {
  return users.find(u => u.socketId === socketId);
}

function getUsersInRoom(room) {
  return users.filter(u => u.room === room);
}

function saveMessage({ username, room, message, isAdmin = false }) {
  const timestamp = new Date().toISOString();
  const msg = { username, room, message, timestamp, isAdmin };
  messages.push(msg);
  return msg;
}

function getMessagesForRoom(room) {
  return messages.filter(m => m.room === room);
}

function getAllOnlineCount() {
  return users.length;
}

module.exports = {
  addUser,
  removeUser,
  getUser,
  getUsersInRoom,
  saveMessage,
  getMessagesForRoom,
  getAllOnlineCount
};
