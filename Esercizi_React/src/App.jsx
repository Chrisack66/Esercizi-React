import { useState, useEffect, useRef } from "react";
import useSWR from "swr";
import "./App.css";

const fetcher = (url) => fetch(url).then((res) => res.json());

function App() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Ciao! Come stai?", sender: "other" },
  ]);
  const [input, setInput] = useState("");
  const [botTrigger, setBotTrigger] = useState(0);
  const chatEndRef = useRef(null);

  const MOCKI_URL = "https://mocki.io/v1/860dbc64-fe39-4014-a6b2-82f8b29e0d83"; 

  const { data, error, isLoading } = useSWR(
    botTrigger ? MOCKI_URL : null, 
    fetcher
  );

  const sendMessage = () => {
    if (input.trim() === "") return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text: input, sender: "me" },
    ]);
    setInput("");

    setBotTrigger((prev) => prev + 1);
  };

  useEffect(() => {
    if (data?.response) {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), text: data.response, sender: "other" },
      ]);
    }
  }, [data]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-container">
      <div className="chat-header">Chat con Bot</div>

      <div className="chat-messages">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`message ${msg.sender === "me" ? "sent" : "received"}`}
          >
            {msg.text}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          placeholder="Scrivi un messaggio..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
