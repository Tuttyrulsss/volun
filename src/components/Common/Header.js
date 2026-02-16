import React from 'react';
import './Header.css';

function Header({ currentUser, onLogout, onProfileClick }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="header-title">🌱 VolunteerHub</h1>
        </div>
        <div className="header-right">
          <button 
            className="profile-button"
            onClick={onProfileClick}
          >
            👤 {currentUser.name} {currentUser.surname}
          </button>
          <button 
            className="logout-button"
            onClick={onLogout}
          >
            Выход
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
