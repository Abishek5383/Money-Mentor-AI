import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Chat.css';

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: 'model', content: "Hi! I'm MoneyMentor, your strict but helpful Indian financial advisor. Ask me anything about PPF, SIPs, taxes, or hitting your FIRE goals!" }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal.trim();
    const newMessages = [...messages, { role: 'user', content: userText }];
    setMessages(newMessages);
    setInputVal('');
    setLoading(true);

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      // Send the history excluding the newly added user message to match the backend expectation
      // We also must drop the very first hardcoded greeting message, because Gemini strictly requires chat history to start with a 'user' role.
      const historyPayload = newMessages.slice(1, -1).map(m => ({
        role: m.role,
        content: m.content
      }));

      const response = await axios.post('http://localhost:8000/chat/ask', {
        message: userText,
        conversation_history: historyPayload
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessages([...newMessages, { role: 'model', content: response.data.response }]);
    } catch (err) {
      console.error(err);
      setMessages([...newMessages, { role: 'model', content: "Sorry, I'm having trouble connecting right now. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  // Basic markdown parser for bold text and list items
  const formatText = (text) => {
    return text.split('\n').map((line, i) => {
      // Handle bold
      let formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      if (formattedLine.startsWith('* ')) {
        return <li key={i} dangerouslySetInnerHTML={{ __html: formattedLine.substring(2) }}></li>;
      }
      return <p key={i} dangerouslySetInnerHTML={{ __html: formattedLine }}></p>;
    });
  };

  return (
    <div className="bg-[#080B12] min-h-screen relative overflow-hidden">
      {/* Background Decor */}
      <div className="fixed top-[20%] right-[-10%] w-[40%] h-[40%] bg-primary-container/5 blur-[120px] rounded-full -z-10"></div>
      
      <nav className="dashboard-nav">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div className="logo text-[#00FF88]">MoneyMentor AI</div>
        </Link>
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/fire-planner">FIRE Planner</Link>
        </div>
      </nav>

      <main className="chat-container">
        <header className="chat-header">
          <h1 className="chat-title">
            <span className="material-symbols-outlined" style={{ color: 'var(--primary-accent)' }}>chat_bubble</span>
            AI Financial Advisor
          </h1>
        </header>

        <div className="chat-window">
          <div className="messages-area">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message-bubble ${msg.role === 'user' ? 'message-user' : 'message-model'}`}>
                {msg.role === 'user' ? msg.content : formatText(msg.content)}
              </div>
            ))}
            {loading && (
              <div className="message-bubble message-model" style={{ display: 'inline-flex' }}>
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="chat-input-area">
            <div className="chat-input-wrapper">
              <input 
                type="text" 
                className="chat-input" 
                placeholder="Ask about ELSS, Term Insurance, or tax limits..." 
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                disabled={loading}
              />
            </div>
            <button type="submit" className="btn-send" disabled={loading || !inputVal.trim()}>
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
