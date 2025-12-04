import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, DollarSign } from 'lucide-react';
import BettingModal from './BettingModal';
import '../styles/poll-card.css';

const PollCard = ({ poll }) => {
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <div className="poll-card">
      <div className="poll-header">
        <Link to={`/user/${poll.creator.handle}`} className="poll-creator" style={{ textDecoration: 'none' }}>
          <img src={poll.creator.avatar} alt={poll.creator.name} className="creator-avatar" />
          <div className="creator-info">
            <span className="creator-name">{poll.creator.name}</span>
            <span className="creator-handle">{poll.creator.handle}</span>
          </div>
        </Link>
        <div className="poll-meta">
          <span className="time-ago">{poll.createdAt}</span>
        </div>
      </div>

      <h3 className="poll-question">{poll.question}</h3>

      <div className="poll-options">
        {poll.options.map((option) => (
          <div 
            key={option.id} 
            className="poll-option"
            onClick={() => setSelectedOption(option)}
          >
            <span className="option-text">{option.text}</span>
            <span className="option-odds">{option.odds}x</span>
          </div>
        ))}
      </div>

      <div className="poll-footer">
        <div className="pool-info">
          <DollarSign size={16} className="pool-icon" />
          <span>Pool:</span>
          <span className="pool-amount">{poll.totalPool.toLocaleString()} pts</span>
        </div>
        <div className="ends-info">
          <Clock size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
          Ends {poll.endsAt}
        </div>
      </div>

      {selectedOption && (
        <BettingModal 
          poll={poll} 
          option={selectedOption} 
          onClose={() => setSelectedOption(null)} 
        />
      )}
    </div>
  );
};

export default PollCard;
