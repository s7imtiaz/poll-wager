import React, { createContext, useContext, useState, useEffect } from 'react';

const FriendContext = createContext();

export const useFriends = () => useContext(FriendContext);

export const FriendProvider = ({ children }) => {
  const [friends, setFriends] = useState(() => {
    const saved = localStorage.getItem('pollwager_friends');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pollwager_friends', JSON.stringify(friends));
  }, [friends]);

  const addFriend = (user) => {
    if (!friends.find(f => f.id === user.id)) {
      setFriends(prev => [...prev, user]);
    }
  };

  const removeFriend = (userId) => {
    setFriends(prev => prev.filter(f => f.id !== userId));
  };

  const isFriend = (userId) => {
    return friends.some(f => f.id === userId);
  };

  return (
    <FriendContext.Provider value={{ friends, addFriend, removeFriend, isFriend }}>
      {children}
    </FriendContext.Provider>
  );
};
