import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, PlusCircle, User, Trophy, MessageSquare } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import '../styles/layout.css';

const Sidebar = () => {
  const { balance } = useWallet();

  return (
    <aside className="sidebar">
      <div className="logo-container">
        <Trophy className="logo-icon" size={28} />
        <span className="logo-text">PollWager</span>
      </div>
      
      <nav className="nav-menu">
        <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <Home size={24} />
          <span>Feed</span>
        </NavLink>
        
        <NavLink to="/create" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <PlusCircle size={24} />
          <span>Create</span>
        </NavLink>
        
        <NavLink to="/messages" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <MessageSquare size={24} />
          <span>Messages</span>
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <User size={24} />
          <span>Profile</span>
        </NavLink>
      </nav>
      
      <div className="user-mini-profile">
        {/* Placeholder for user balance/mini profile */}
        <div className="balance-display">
          <span className="label">Balance</span>
          <span className="amount">{balance.toLocaleString()} pts</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
