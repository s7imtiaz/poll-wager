import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { useMessages } from '../context/MessageContext';
import { useFriends } from '../context/FriendContext';
import '../styles/messages.css';

const Messages = () => {
  const { getConversationsList, messages } = useMessages();
  const { friends } = useFriends();
  
  const conversationHandles = getConversationsList();

  // Helper to get last message
  const getLastMessage = (handle) => {
    const convo = messages.filter(m => 
      (m.from === handle || m.to === handle)
    ).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    return convo[0];
  };

  // Helper to get user details (from friends or mock lookup)
  const getUserDetails = (handle) => {
    const friend = friends.find(f => f.handle === handle);
    if (friend) return friend;
    return { name: handle, handle, avatar: 'https://i.pravatar.cc/150' };
  };

  return (
    <div className="messages-page">
      <h1 style={{ marginBottom: '2rem' }}>Messages</h1>

      <div className="conversations-list">
        {conversationHandles.length === 0 ? (
          <div className="empty-state">
            <MessageSquare size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <p>No messages yet.</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Visit a profile to start chatting!</p>
          </div>
        ) : (
          conversationHandles.map(handle => {
            const user = getUserDetails(handle);
            const lastMsg = getLastMessage(handle);
            
            return (
              <Link to={`/messages/${handle}`} key={handle} className="conversation-card">
                <img src={user.avatar} alt={user.name} className="convo-avatar" />
                <div className="convo-info">
                  <div className="convo-header">
                    <span className="convo-name">{user.name}</span>
                    <span className="convo-time">
                      {new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="convo-preview">
                    {lastMsg.from === handle ? '' : 'You: '}
                    {lastMsg.text}
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Messages;
