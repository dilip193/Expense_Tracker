import React, { useState } from 'react';
import Header from '../Header';
import AddExpense from './AddExpense';
import Overview from './Overview';
import ManageExpenses from './ManageExpenses';
import Calculator from './Calculator';
import './Dashboard.css';

const Dashboard = () => {
  const [activeSection, setActiveSection]   = useState('add');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleExpenseAdded = () => setRefreshTrigger(prev => prev + 1);

  const renderSection = () => {
    switch (activeSection) {
      case 'add':        return <AddExpense onExpenseAdded={handleExpenseAdded} />;
      case 'overview':   return <Overview key={refreshTrigger} />;
      case 'manage':     return <ManageExpenses key={refreshTrigger} onExpenseUpdated={handleExpenseAdded} />;
      case 'calculator': return <Calculator />;
      default:           return <AddExpense onExpenseAdded={handleExpenseAdded} />;
    }
  };

  return (
    <div className="dashboard-container">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main className="dashboard-main">
        <div className="dashboard-content">
          {renderSection()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;