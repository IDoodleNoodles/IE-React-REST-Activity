import React from 'react';
import { useAuth } from '../../context/AuthContext';
import './Forum.css';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="forum-header">
      <div className="header-content">
        <h1>Community Forum</h1>
        <div className="user-info">
          <span>Welcome, {user?.username}!</span>
          <button onClick={logout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;