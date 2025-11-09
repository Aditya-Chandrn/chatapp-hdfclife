import React, { useEffect, useState, useRef } from "react";
import { socket } from "../utils/socket";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";
import OnlineUsers from "../components/OnlineUsers";

export default function Chat({ userData, onLeave }) {
  const { username, room } = userData;
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [adminBroadcasts, setAdminBroadcasts] = useState([]);
  const messagesRef = useRef(null);

  useEffect(() => {
    socket.connect();

    socket.emit("joinRoom", { username, room }, (res) => {
      if (res && res.error) {
        alert(res.error);
      }
    });

    socket.on("pastMessages", (past) => {
      setMessages(past || []);
    });

    socket.on("message", (msg) => {
      setMessages((m) => [...m, msg]);
    });

    socket.on("privateMessage", (pm) => {
      // show private message — could show differently
      setMessages((m) => [...m, { ...pm, private: true }]);
    });

    socket.on("roomData", ({ users }) => {
      setUsers(users || []);
    });

    socket.on("adminMessage", (msg) => {
      setAdminBroadcasts((a) => [...a, msg]);
    });

    return () => {
      socket.disconnect();
    };
  }, [username, room]);

  // send message
  const sendMessage = (text, cb) => {
    socket.emit("sendMessage", { message: text }, cb);
  };

  // admin broadcast (only if you want a local admin button)
  const sendAdminBroadcast = (text) => {
    socket.emit("adminBroadcast", { message: text });
  };

  const leaveRoom = () => {
    socket.disconnect();
    onLeave();
  };

  return (
    <div className="w-full max-w-4xl bg-white rounded-xl shadow p-4 grid grid-cols-3 gap-4">
      <div className="col-span-2 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Room: {room}</h3>
          <div className="text-sm text-gray-600">
            Logged in as <span className="font-medium">{username}</span>
          </div>
        </div>

        <div className="flex-1 overflow-auto border rounded p-2" ref={messagesRef}>
          <MessageList messages={messages} currentUser={username} />
        </div>

        <MessageInput onSend={sendMessage} onAdminBroadcast={sendAdminBroadcast} />
        <div className="mt-2 flex justify-between">
          <button onClick={leaveRoom} className="px-4 py-2 border rounded">Leave</button>
          <div className="text-sm text-gray-500">Users in room: {users.length}</div>
        </div>
      </div>

      <div className="col-span-1">
        <OnlineUsers users={users} />
        <div className="mt-4">
          <h4 className="font-semibold mb-2">Admin Broadcasts</h4>
          <ul className="space-y-1 text-sm text-gray-700">
            {adminBroadcasts.map((b, i) => (
              <li key={i} className="bg-gray-50 p-2 rounded">{b.message} — <em className="text-xs">Admin</em></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
