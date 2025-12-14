// ==========================================================
// ♾️ ChatWindow.tsx | Charley FullStack™ Conversation Panel
// ==========================================================
// 🧠 Purpose:
// Main chat interface connecting user ↔ Charley FullStack™
// via PinealMind™ backend.
//
// 🧩 Usage:
// Imported into <App /> as the primary chat window.
//
// 🛠 Tools Used:
// - React + TypeScript
// - Axios (via PinealMind API)
// - Local state for message history
//
// 📦 Features:
// - Displays chat bubbles for user & Charley
// - Handles async send/receive from PinealMind
// - Loading indicator & graceful error fallback
// ==========================================================

import React, { useState } from "react";
import "./ChatWindow.css";
import { sendThought } from "../../sdk/brain";
import MessageBubble, {
 type MessageBubbleProps,
} from "../MessageBubble/MessageBubble";
import AvatarDisplay from "../AvatarDisplay/AvatarDisplay";


const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<MessageBubbleProps[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: MessageBubbleProps = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const insight = await sendThought(input);
      const charleyReply: MessageBubbleProps = { role: "charley", text: insight };
      setMessages((prev) => [...prev, charleyReply]);
    } catch (error) {
      console.error("⚠️ Error sending thought:", error);
      const fallback: MessageBubbleProps = {
        role: "charley",
        text: "⚠️ PinealMind link failed.",
      };
      setMessages((prev) => [...prev, fallback]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container">
      <AvatarDisplay />
      <div className="chat-box">
        {messages.map((msg, idx) => (
          <MessageBubble key={idx} role={msg.role} text={msg.text} />
        ))}
        {isLoading && (
          <MessageBubble role="charley" text="Charley is thinking..." />
        )}
      </div>

      <div className="input-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Talk to Charley..."
          disabled={isLoading}
        />
        <button onClick={handleSend} disabled={isLoading}>
          {isLoading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;
