import React, { useState } from 'react';
import { X, Trophy } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import '../styles/modal.css';

const BettingModal = ({ poll, option, onClose }) => {
  const { balance, placeBet } = useWallet();
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const potentialPayout = amount ? Math.floor(parseInt(amount) * option.odds) : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const betAmount = parseInt(amount);

    if (!betAmount || betAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (betAmount > balance) {
      setError('Insufficient funds');
      return;
    }

    const success = placeBet(poll.id, option.id, betAmount, option.odds, option.text, poll.question);
    if (success) {
      onClose();
    } else {
      setError('Failed to place bet');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Place Your Wager</h2>
          <button className="close-button" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="bet-summary">
          <p className="bet-question">{poll.question}</p>
          <div className="bet-selection">
            <span className="label">You are betting on:</span>
            <span className="selection-value">{option.text}</span>
            <span className="odds-badge">{option.odds}x Payout</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Wager Amount</label>
            <div className="amount-input-wrapper">
              <input
                type="number"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError('');
                }}
                placeholder="0"
                min="1"
                max={balance}
                autoFocus
              />
              <span className="currency-suffix">pts</span>
            </div>
            <div className="balance-hint">Available: {balance.toLocaleString()} pts</div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="payout-preview">
            <span>Potential Win:</span>
            <span className="payout-amount">+{potentialPayout.toLocaleString()} pts</span>
          </div>

          <button type="submit" className="submit-bet-btn" disabled={!amount || parseInt(amount) <= 0}>
            Place Bet
          </button>
        </form>
      </div>
    </div>
  );
};

export default BettingModal;
