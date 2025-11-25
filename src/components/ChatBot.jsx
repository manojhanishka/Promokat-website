import { useState } from "react";
import rules from "../chatRules.json"; // import rules

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! 🤖 I’m your assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    const newMessages = [...messages, { sender: "user", text: userMessage }];

    // Find a matching rule
    let botReply = "Sorry, I don’t understand 🤔";
    for (let rule of rules) {
      if (
        rule.keywords.some((kw) =>
          userMessage.toLowerCase().includes(kw.toLowerCase())
        )
      ) {
        botReply = rule.reply;
        break;
      }
    }

    newMessages.push({ sender: "bot", text: botReply });

    setMessages(newMessages);
    setInput("");
  };

  return (
    <div>
      {/* Floating Button (custom image instead of 💬) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 rounded-full shadow-lg transition"
      >
        <img
          src="/images/logo.jpg"
          alt="ChatBot"
          className="w-16 h-16 rounded-full border-2 border-white shadow-lg hover:scale-105 transition"
        />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 w-80 bg-white rounded-xl shadow-lg border flex flex-col animate-fade-in">
          <div className="bg-blue-600 text-white px-4 py-2 rounded-t-xl flex items-center gap-2">
            <img
              src="/images/logo.jpg"
              alt="Bot Avatar"
              className="w-8 h-8 rounded-full border border-white"
            />
            <span className="font-semibold">Assistant Bot</span>
          </div>
          <div className="flex-1 p-3 overflow-y-auto h-64">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`mb-2 ${
                  msg.sender === "user" ? "text-right" : "text-left"
                }`}
              >
                <span
                  className={`inline-block px-3 py-2 rounded-lg ${
                    msg.sender === "user"
                      ? "bg-blue-100 text-blue-900"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  {msg.text}
                </span>
              </div>
            ))}
          </div>
          <div className="flex border-t">
            <input
              type="text"
              className="flex-1 p-2 outline-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message..."
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-4"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
