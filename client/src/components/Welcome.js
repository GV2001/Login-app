import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './Welcome.css';

const Welcome = () => {
  const navigate = useNavigate();
  const { logout, getUser } = useAuth();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        <div className="welcome-icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="#667eea" strokeWidth="2"/>
            <path d="M8 12L11 15L16 9" stroke="#667eea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        
        <h1 className="welcome-title">Welcome, {user?.username}!</h1>
        <p className="welcome-message">You have successfully logged in to your account.</p>
        
        <div className="welcome-info">
          <div className="info-item">
            <span className="info-label">Username:</span>
            <span className="info-value">{user?.username}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Status:</span>
            <span className="info-value status-active">Active</span>
          </div>
        </div>

        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Welcome;
