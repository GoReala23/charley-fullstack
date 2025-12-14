// ==========================================================
// ♾️ Home.tsx | Charley FullStack™ Chat Entry Page
// ==========================================================
// 🧠 Purpose:
// Main landing page that mounts the ChatWindow interface.
// ==========================================================

import React from "react";
import ChatWindow from "../components/ChatWindow/ChatWindow";

const Home: React.FC = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", height: "100vh" }}>
      <ChatWindow />
    </div>
  );
};

export default Home;
