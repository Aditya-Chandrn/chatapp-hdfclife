import React, { useState } from "react";

export default function Join({ onJoin }) {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("general");
  const [error, setError] = useState("");

  const handleJoin = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setError("Please enter a username");
      return;
    }
    onJoin({ username: username.trim(), room: room.trim() || "general" });
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow p-6">
      <h2 className="text-2xl font-semibold mb-4">Join Chat</h2>
      <form onSubmit={handleJoin} className="space-y-4">
        <div>
          <label className="block text-sm">Username</label>
          <input
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError(""); }}
            className="w-full px-3 py-2 border rounded"
            placeholder="Enter username"
          />
        </div>
        <div>
          <label className="block text-sm">Room (optional)</label>
          <input
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="room name or number"
          />
        </div>
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button className="w-full py-2 bg-blue-600 text-white rounded">Join</button>
      </form>
    </div>
  );
}
