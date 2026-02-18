import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ activeSection, setActiveSection }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { id: 'add',        label: 'Add Expense', icon: '➕' },
    { id: 'overview',   label: 'Overview',    icon: '📊' },
    { id: 'manage',     label: 'Manage',      icon: '📝' },
    { id: 'calculator', label: 'Calculator',  icon: '🔢' },
  ];

  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="header-logo">💰 Expense Tracker</h1>
          <nav className="header-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setActiveSection(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">{user.name}</span>
            <span className="user-email">{user.email}</span>
          </div>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </div>
    </header>
  );
};

export default Header;