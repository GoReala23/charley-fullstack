// ==========================================================
// 💬 MessageBubble.tsx | Charley FullStack™ Chat UI Element
// ==========================================================
// 🧠 Purpose:
// Renders an individual chat bubble for user ↔ Charley.
//
// 🔌 Usage:
// <MessageBubble role="user" text="Hi Charley!" />
//
// 🛠 Tools Used:
// - React + TypeScript
// - Local CSS for alignment & animation
//
// 📦 Features:
// - Distinct styling for user vs Charley messages
// - Left/right alignment
// - Fade-in message animation
// ==========================================================

import React from "react";
import "./MessageBubble.css";

export interface MessageBubbleProps {
  role: "user" | "charley";
  text: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ role, text }) => {
  const isCharley = role === "charley";
  return (
    <div className={`message-bubble ${isCharley ? "charley" : "user"}`}>
      <p>{text}</p>
    </div>
  );
};

export default MessageBubble;
