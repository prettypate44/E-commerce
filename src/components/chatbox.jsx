import { useState } from "react";

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    const userMessage = { text: input, sender: "user" };

    const res = await fetch("https://your-backend-url/api/chatbot", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    });

    const data = await res.json();

    const botMessage = {
      text: data.reply,
      sender: "bot",
      products: data.products || [],
    };

    setMessages([...messages, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div style={{
      position: "fixed",
      bottom: "20px",
      right: "20px",
      width: "300px",
      background: "#fff",
      border: "1px solid #ccc",
      padding: "10px"
    }}>
      <h4>🤖 Chat Assistant</h4>

      <div style={{ height: "200px", overflowY: "auto" }}>
        {messages.map((msg, i) => (
          <div key={i}>
            <p><b>{msg.sender}:</b> {msg.text}</p>

            {msg.products && msg.products.map(p => (
              <div key={p._id}>
                <small>{p.name} - ${p.price}</small>
              </div>
            ))}
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask something..."
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
};



//upgraded to show product recommendations in chat responses
{msg.products && msg.products.map(p => (
  <div key={p._id} style={{ border: "1px solid #ccc", margin: "5px" }}>
    <img src={p.image} width="50" />
    <p>{p.name}</p>
    <p>₦{p.price}</p>
  </div>
))}
//updated to handle AI actions (e.g. add to cart) and show confirmation in chat
if (data.action === "added_to_cart") {
  alert("Item added to cart!");
}


//order confirmation in chat

if (data.action === "order_created") {
  alert("Order placed successfully!");
}

<button onClick={startVoice}>🎤 Speak</button>

//add voice input support(speech recognition/speech-to-text)

export default Chatbot;