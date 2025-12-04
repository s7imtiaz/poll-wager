import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UserPlus, UserMinus, ArrowLeft, MessageSquare } from 'lucide-react';
import { useFriends } from '../context/FriendContext';
import { MOCK_POLLS } from '../utils/mockData';
import '../styles/profile.css';

const PublicProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addFriend, removeFriend, isFriend } = useFriends();

  // Find user from mock polls (since we don't have a real user db)
  // In a real app, we'd fetch user by ID
  const poll = MOCK_POLLS.find(p => p.creator.handle === id || p.creator.name === id); // Hacky lookup for demo
  
  // Fallback if we can't find them in polls (shouldn't happen if clicked from feed)
  const user = poll ? poll.creator : { name: 'Unknown User', handle: '@unknown', avatar: 'https://i.pravatar.cc/150' };
  
  // Use a stable ID for the friend check (handle is unique enough for this demo)
  const userId = user.handle; 
  const isFollowing = isFriend(userId);

  const handleToggleFriend = () => {
    if (isFollowing) {
      removeFriend(userId);
    } else {
      addFriend({ id: userId, ...user });
    }
  };

  return (
    <div className="profile-page">
      <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="profile-header">
        <div className="user-info-large">
          <img src={user.avatar} alt={user.name} className="avatar-large" />
          <div>
            <h1>{user.name}</h1>
            <span className="handle-large">{user.handle}</span>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            onClick={() => navigate(`/messages/${user.handle}`)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-hover)',
              color: 'var(--text-main)',
              fontWeight: 600,
              border: '1px solid var(--border)'
            }}
          >
            <MessageSquare size={18} />
            Message
          </button>

          <button 
            className={`friend-btn ${isFollowing ? 'following' : ''}`}
            onClick={handleToggleFriend}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              backgroundColor: isFollowing ? 'var(--bg-hover)' : 'var(--primary)',
              color: isFollowing ? 'var(--text-main)' : 'white',
              fontWeight: 600,
              border: isFollowing ? '1px solid var(--border)' : 'none'
            }}
          >
            {isFollowing ? (
              <>
                <UserMinus size={18} />
                Unfriend
              </>
            ) : (
              <>
                <UserPlus size={18} />
                Add Friend
              </>
            )}
          </button>
        </div>
      </div>

      <div className="section-title">
        <h2>Recent Polls</h2>
      </div>
      
      {/* List polls created by this user */}
      <div className="bets-list">
        {MOCK_POLLS.filter(p => p.creator.handle === user.handle).map(poll => (
          <div key={poll.id} className="bet-card">
            <div className="bet-info">
              <div className="bet-header">
                <span className="bet-poll-question">{poll.question}</span>
              </div>
              <div className="bet-details">
                <span>Pool: {poll.totalPool.toLocaleString()} pts</span>
                <span>Ends: {poll.endsAt}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PublicProfile;
