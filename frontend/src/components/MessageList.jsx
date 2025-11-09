import React, { useEffect, useRef } from "react";
import dayjs from "dayjs";

export default function MessageList({ messages = [], currentUser }) {
  const bottomRef = useRef(null);

  // auto-scroll to latest
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="space-y-3">
      {messages.map((m, idx) => {
        const mine = m.username === currentUser && !m.isAdmin && !m.private;
        const isAdmin = m.isAdmin;
        const time = dayjs(m.timestamp).format("HH:mm:ss");
        return (
          <div key={idx} className={`p-2 rounded ${isAdmin ? "bg-yellow-100 text-yellow-900" : mine ? "bg-blue-100 self-end" : "bg-gray-100"}`}>
            <div className="text-xs text-gray-600">
              <strong>{m.username}</strong> <span className="ml-2">{time}</span>
            </div>
            <div className="mt-1">{m.message}</div>
            {m.private && <div className="text-xs text-red-600">Private</div>}
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
