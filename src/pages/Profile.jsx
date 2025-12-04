import React from 'react';
import { User, TrendingUp, History, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { useFriends } from '../context/FriendContext';
import { MOCK_USER } from '../utils/mockData';
import '../styles/profile.css';

const Profile = () => {
  const { balance, bets, resolveBet } = useWallet();
  const { friends } = useFriends();

  const activeBets = bets.filter(b => b.status === 'active');
  const pastBets = bets.filter(b => b.status !== 'active');

  const totalWagered = bets.reduce((acc, bet) => acc + bet.amount, 0);
  const totalWon = bets
    .filter(b => b.status === 'won')
    .reduce((acc, bet) => acc + bet.potentialPayout, 0);
  
  const netProfit = totalWon - totalWagered; // Simplified logic (doesn't account for initial balance)

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="user-info-large">
          <img src={MOCK_USER.avatar} alt={MOCK_USER.name} className="avatar-large" />
          <div>
            <h1>{MOCK_USER.name}</h1>
            <span className="handle-large">{MOCK_USER.handle}</span>
          </div>
        </div>
        <div className="stats-card">
          <div className="stat-item">
            <span className="stat-label">Balance</span>
            <span className="stat-value highlight">{balance.toLocaleString()} pts</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Bets</span>
            <span className="stat-value">{bets.length}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Net PnL</span>
            <span className={`stat-value ${netProfit >= 0 ? 'positive' : 'negative'}`}>
              {netProfit >= 0 ? '+' : ''}{netProfit.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <div className="section-title">
        <TrendingUp size={20} />
        <h2>Active Wagers</h2>
      </div>

      <div className="bets-list">
        {activeBets.length === 0 ? (
          <div className="empty-state">No active wagers. Go place some bets!</div>
        ) : (
          activeBets.map(bet => (
            <div key={bet.id} className="bet-card active">
              <div className="bet-info">
                <div className="bet-header">
                  <span className="bet-poll-question">{bet.pollQuestion}</span>
                  <span className="bet-amount">{bet.amount} pts</span>
                </div>
                <div className="bet-details">
                  <span>Selection: <strong>{bet.optionText}</strong></span>
                  <span className="bet-odds">@{bet.odds}x</span>
                  <span className="potential-win">Potential Win: {bet.potentialPayout}</span>
                </div>
              </div>
              <div className="debug-actions">
                <span className="debug-label">Debug: Resolve</span>
                <button className="btn-win" onClick={() => resolveBet(bet.id, 'won')}>Win</button>
                <button className="btn-lose" onClick={() => resolveBet(bet.id, 'lost')}>Lose</button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Friends Section */}
      <div className="section-title" style={{ marginTop: '3rem' }}>
        <User size={20} />
        <h2>Friends ({friends.length})</h2>
      </div>

      <div className="bets-list">
        {friends.length === 0 ? (
          <div className="empty-state">No friends yet. Find people in the feed!</div>
        ) : (
          friends.map(friend => (
            <div key={friend.id} className="bet-card" style={{ cursor: 'pointer' }} onClick={() => window.location.href = `/user/${friend.handle}`}>
              <div className="bet-info" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={friend.avatar} alt={friend.name} style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                <div>
                  <div style={{ fontWeight: '600' }}>{friend.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{friend.handle}</div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="section-title">
        <History size={20} />
        <h2>History</h2>
      </div>

      <div className="bets-list">
        {pastBets.length === 0 ? (
          <div className="empty-state">No history yet.</div>
        ) : (
          pastBets.map(bet => (
            <div key={bet.id} className={`bet-card ${bet.status}`}>
              <div className="bet-info">
                <div className="bet-header">
                  <span className="bet-poll-question">{bet.pollQuestion}</span>
                  <span className={`bet-amount ${bet.status === 'won' ? 'won-text' : ''}`}>
                    {bet.status === 'won' ? `+${bet.potentialPayout}` : `-${bet.amount}`} pts
                  </span>
                </div>
                <div className="bet-details">
                  <span>Selection: <strong>{bet.optionText}</strong></span>
                  <span className="bet-status-badge">
                    {bet.status === 'won' ? <CheckCircle size={14} /> : <XCircle size={14} />}
                    {bet.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <button 
          onClick={() => {
            if(confirm('Reset all data? This cannot be undone.')) {
              localStorage.clear();
              window.location.reload();
            }
          }}
          style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textDecoration: 'underline' }}
        >
          Reset Demo Data
        </button>
      </div>
    </div>
  );
};

export default Profile;
