import React, { useState, useEffect, useRef } from "react";
import "./Agribot.css";

const Agribot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleOpen = () => {
    setOpen(true);
    if (messages.length === 0) {
      setMessages([
        {
          sender: "bot",
          text: "👋 Hi! I'm AgriBot 🌱 How can I help you with farming today?",
        },
      ]);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);

    try {
      const response = await fetch(" https://unified-smart-village-application-system.onrender.com/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      let data = {};

      try {
        data = await response.json(); 
      } catch (parseErr) {
        console.error("❌ Failed to parse backend JSON:", parseErr);
      }

      if (!response.ok) {
        const errMsg =
          data?.reply || `⚠️ Server error: ${response.status}`;
        throw new Error(errMsg);
      }

      const botReply = data?.reply || "⚠️ No response from server";

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: botReply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: `⚠️ Error: ${error.message}` },
      ]);
    }

    setInput("");
  };

  return (
    <div className="chatbot-container">
      {!open && (
        <button className="chatbot-button" onClick={handleOpen}>
          🌱
        </button>
      )}

      {open && (
        <>
          <input type="checkbox" id="expandToggle" className="expand-toggle" />

          <div className="chatbot-window">
            <div className="chatbot-header">
              <label htmlFor="expandToggle" className="expand-btn">
                &#x26F6;
              </label>
              <span>🌱 AgriBot</span>
              <button
                className="close-btn"
                onClick={() => {
                  setOpen(false);
                  setMessages([]);
                  setInput("");
                }}
              >
                ✖
              </button>
            </div>

            <div className="chatbot-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`message ${msg.sender}`}>
                  {msg.sender === "bot" ? (
                    <div
                      dangerouslySetInnerHTML={{
                        __html: msg.text,
                      }}
                    />
                  ) : (
                    msg.text
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chatbot-input">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me about farming..."
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button onClick={handleSend}>➤</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Agribot;
