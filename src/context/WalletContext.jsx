import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USER } from '../utils/mockData';

const WalletContext = createContext();

export const useWallet = () => useContext(WalletContext);

export const WalletProvider = ({ children }) => {
  // Initialize from localStorage or mock data
  const [balance, setBalance] = useState(() => {
    const saved = localStorage.getItem('pollwager_balance');
    return saved ? parseInt(saved, 10) : MOCK_USER.balance;
  });

  const [bets, setBets] = useState(() => {
    const saved = localStorage.getItem('pollwager_bets');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pollwager_balance', balance);
  }, [balance]);

  useEffect(() => {
    localStorage.setItem('pollwager_bets', JSON.stringify(bets));
  }, [bets]);

  const placeBet = (pollId, optionId, amount, odds, optionText, pollQuestion) => {
    if (amount > balance) return false;

    const newBet = {
      id: Date.now().toString(),
      pollId,
      optionId,
      amount,
      odds,
      potentialPayout: Math.floor(amount * odds),
      status: 'active', // active, won, lost
      createdAt: new Date().toISOString(),
      optionText,
      pollQuestion
    };

    setBalance(prev => prev - amount);
    setBets(prev => [newBet, ...prev]);
    return true;
  };

  const resolveBet = (betId, outcome) => { // outcome: 'won' or 'lost'
    setBets(prev => prev.map(bet => {
      if (bet.id === betId && bet.status === 'active') {
        if (outcome === 'won') {
          setBalance(b => b + bet.potentialPayout);
        }
        return { ...bet, status: outcome };
      }
      return bet;
    }));
  };

  return (
    <WalletContext.Provider value={{ balance, bets, placeBet, resolveBet }}>
      {children}
    </WalletContext.Provider>
  );
};
