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
// import { sendThought } from "../../sdk/brain";
import { think } from "../../sdk";
import MessageBubble, {
 type MessageBubbleProps,
} from "../MessageBubble/MessageBubble";
import AvatarDisplay from "../AvatarDisplay/AvatarDisplay";


const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<MessageBubbleProps[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const message = input.trim();

    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await think({ message, conversationId: conversationId ?? undefined });
      setConversationId(result.conversationId);

      setMessages((prev) => [
        ...prev,
        { role: "charley", text: result.reply },
      ]);
    } catch (error) {
      console.error("⚠️ Chatbot send failed:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "charley",
          text: "⚠️ Backend request failed. Check console/network for status code.",
        },
      ]);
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
