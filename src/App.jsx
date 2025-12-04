import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

import Feed from './pages/Feed';
import CreatePoll from './pages/CreatePoll';
import Profile from './pages/Profile';
import PublicProfile from './pages/PublicProfile';
import Messages from './pages/Messages';
import Chat from './pages/Chat';

import { WalletProvider } from './context/WalletContext';
import { FriendProvider } from './context/FriendContext';
import { MessageProvider } from './context/MessageContext';

function App() {
  return (
    <WalletProvider>
      <FriendProvider>
        <MessageProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Feed />} />
                <Route path="/create" element={<CreatePoll />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/user/:id" element={<PublicProfile />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/messages/:handle" element={<Chat />} />
              </Routes>
            </Layout>
          </Router>
        </MessageProvider>
      </FriendProvider>
    </WalletProvider>
  );
}

export default App;
