import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { useMessages } from '../context/MessageContext';
import { useFriends } from '../context/FriendContext';
import { MOCK_USER } from '../utils/mockData';
import '../styles/messages.css';

const Chat = () => {
  const { handle } = useParams();
  const navigate = useNavigate();
  const { messages, sendMessage, getConversation } = useMessages();
  const { friends } = useFriends();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const conversation = getConversation(handle);
  
  // Get user details
  const friend = friends.find(f => f.handle === handle);
  const user = friend || { name: handle, handle, avatar: 'https://i.pravatar.cc/150' };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      sendMessage(user, inputText);
      setInputText('');
    }
  };

  return (
    <div className="chat-page">
      <div className="chat-header">
        <button onClick={() => navigate('/messages')} style={{ color: 'var(--text-muted)' }}>
          <ArrowLeft size={24} />
        </button>
        <img src={user.avatar} alt={user.name} style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
        <div>
          <div style={{ fontWeight: '600' }}>{user.name}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{user.handle}</div>
        </div>
      </div>

      <div className="chat-messages">
        {conversation.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
            Start a conversation with {user.name}!
          </div>
        ) : (
          conversation.map(msg => (
            <div 
              key={msg.id} 
              className={`message-bubble ${msg.from === MOCK_USER.handle ? 'sent' : 'received'}`}
            >
              {msg.text}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-area" onSubmit={handleSend}>
        <input
          type="text"
          className="chat-input"
          placeholder="Type a message..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit" className="send-btn" disabled={!inputText.trim()}>
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default Chat;
