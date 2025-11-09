import React, { useState } from "react";
import Join from "./pages/Join";
import Chat from "./pages/Chat";

export default function App() {
  const [userData, setUserData] = useState(null); // { username, room }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {!userData ? (
        <Join onJoin={(data) => setUserData(data)} />
      ) : (
        <Chat userData={userData} onLeave={() => setUserData(null)} />
      )}
    </div>
  );
}
