import React from "react";

export default function OnlineUsers({ users = [] }) {
  return (
    <div className="bg-gray-50 p-3 rounded">
      <h4 className="font-semibold mb-2">Online</h4>
      <ul className="space-y-1">
        {users.map((u) => (
          <li key={u.socketId} className="text-sm">
            {u.username} <span className="text-xs text-gray-500">({u.socketId.slice(0,6)})</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
