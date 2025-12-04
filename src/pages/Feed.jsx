import React, { useState } from 'react';
import { Users, Globe } from 'lucide-react';
import PollCard from '../components/PollCard';
import { MOCK_POLLS } from '../utils/mockData';
import { useFriends } from '../context/FriendContext';
import '../styles/feed.css';

const Feed = () => {
  const [feedType, setFeedType] = useState('global'); // 'global' or 'friends'
  const { friends } = useFriends();

  const filteredPolls = feedType === 'global' 
    ? MOCK_POLLS 
    : MOCK_POLLS.filter(poll => friends.some(f => f.handle === poll.creator.handle));

  return (
    <div className="feed-page">
      <div className="feed-header">
        <h1 style={{ fontSize: '1.75rem' }}>Wagers</h1>
        
        <div className="feed-toggle">
          <button 
            className={`toggle-btn ${feedType === 'global' ? 'active' : ''}`}
            onClick={() => setFeedType('global')}
          >
            <Globe size={18} />
            Global
          </button>
          <button 
            className={`toggle-btn ${feedType === 'friends' ? 'active' : ''}`}
            onClick={() => setFeedType('friends')}
          >
            <Users size={18} />
            Friends
          </button>
        </div>
      </div>

      <div className="polls-list">
        {filteredPolls.length === 0 ? (
          <div className="empty-feed">
            {feedType === 'friends' 
              ? "No polls from friends yet. Add some friends or check the Global feed!" 
              : "No polls available."}
          </div>
        ) : (
          filteredPolls.map((poll) => (
            <PollCard key={poll.id} poll={poll} />
          ))
        )}
      </div>
    </div>
  );
};

export default Feed;
