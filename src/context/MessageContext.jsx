import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_USER } from '../utils/mockData';

const MessageContext = createContext();

export const useMessages = () => useContext(MessageContext);

export const MessageProvider = ({ children }) => {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('pollwager_messages');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('pollwager_messages', JSON.stringify(messages));
  }, [messages]);

  const sendMessage = (toUser, text) => {
    const newMessage = {
      id: Date.now().toString(),
      from: MOCK_USER.handle,
      to: toUser.handle,
      text,
      timestamp: new Date().toISOString(),
      read: false
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const getConversation = (otherHandle) => {
    return messages.filter(m => 
      (m.from === MOCK_USER.handle && m.to === otherHandle) ||
      (m.from === otherHandle && m.to === MOCK_USER.handle)
    ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  };

  const getConversationsList = () => {
    // Get unique users we've talked to
    const handles = new Set();
    messages.forEach(m => {
      if (m.from !== MOCK_USER.handle) handles.add(m.from);
      if (m.to !== MOCK_USER.handle) handles.add(m.to);
    });
    return Array.from(handles);
  };

  return (
    <MessageContext.Provider value={{ messages, sendMessage, getConversation, getConversationsList }}>
      {children}
    </MessageContext.Provider>
  );
};
