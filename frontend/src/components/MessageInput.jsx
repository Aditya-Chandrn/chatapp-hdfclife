import React, { useState } from "react";

export default function MessageInput({ onSend, onAdminBroadcast }) {
  const [text, setText] = useState("");
  const [broadcast, setBroadcast] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim(), () => setText(""));
  };

  const sendBroadcast = (e) => {
    e.preventDefault();
    if (!broadcast.trim()) return;
    onAdminBroadcast(broadcast.trim());
    setBroadcast("");
  };

  return (
    <div className="mt-2">
      <form onSubmit={submit} className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" className="flex-1 px-3 py-2 border rounded" />
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Send</button>
      </form>

      {/* small admin broadcast box (optional) */}
      <form onSubmit={sendBroadcast} className="mt-2 flex gap-2">
        <input placeholder="Admin broadcast (optional test)" value={broadcast} onChange={(e) => setBroadcast(e.target.value)} className="flex-1 px-3 py-2 border rounded text-sm" />
        <button type="submit" className="px-3 py-2 border rounded text-sm">Broadcast</button>
      </form>
    </div>
  );
}
