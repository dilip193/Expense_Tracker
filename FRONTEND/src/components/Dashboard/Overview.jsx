import React, { useState, useEffect } from 'react';
import { expenseAPI } from '../../services/api';
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from 'recharts';
import './Dashboard.css';

const COLORS = [
  '#667eea','#764ba2','#f093fb','#4facfe',
  '#43e97b','#fa709a','#fee140','#30cfd0',
  '#a8edea','#fd746c'
];

const Overview = () => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading]       = useState(true);
  const [dateRange, setDateRange]   = useState('all');

  useEffect(() => { fetchStatistics(); }, [dateRange]);

  const fetchStatistics = async () => {
    setLoading(true);
    try {
      const params = {};
      if (dateRange !== 'all') {
        const endDate = new Date(), startDate = new Date();
        if (dateRange === 'week')  startDate.setDate(endDate.getDate() - 7);
        if (dateRange === 'month') startDate.setMonth(endDate.getMonth() - 1);
        if (dateRange === 'year')  startDate.setFullYear(endDate.getFullYear() - 1);
        params.startDate = startDate.toISOString();
        params.endDate   = endDate.toISOString();
      }
      const res = await expenseAPI.getStatistics(params);
      setStatistics(res.data.statistics);
    } catch (err) {
      console.error('Failed to fetch statistics:', err);
    } finally { setLoading(false); }
  };

  if (loading) return <div className="section-container"><div className="loading-spinner">Loading...</div></div>;

  if (!statistics || statistics.categoryStats.length === 0) return (
    <div className="section-container">
      <div className="section-header"><div><h2>📊 Overview</h2><p>Your spending statistics</p></div></div>
      <div className="empty-state"><p>No expenses yet. Start adding expenses to see your overview!</p></div>
    </div>
  );

  const pieData = statistics.categoryStats.map(i => ({ name: i._id, value: i.total }));
  const barData = statistics.categoryStats.map(i => ({
    category: i._id.length > 12 ? i._id.substring(0,10)+'...' : i._id,
    amount: i.total,
  }));

  return (
    <div className="section-container">
      <div className="section-header">
        <div><h2>📊 Expense Overview</h2><p>Your spending statistics and trends</p></div>
        <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="filter-select">
          <option value="all">All Time</option>
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
        </select>
      </div>

      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>Total Spent</h3>
            <p className="stat-value">${statistics.totalAmount.toFixed(2)}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-info">
            <h3>Total Expenses</h3>
            <p className="stat-value">
              {statistics.categoryStats.reduce((s, c) => s + c.count, 0)}
            </p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📂</div>
          <div className="stat-info">
            <h3>Categories Used</h3>
            <p className="stat-value">{statistics.categoryStats.length}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-info">
            <h3>Top Category</h3>
            <p className="stat-value top-category">{statistics.categoryStats[0]?._id || 'N/A'}</p>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Spending by Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={90}
                labelLine={false}
                label={({ name, percent }) => `${(percent*100).toFixed(0)}%`}
                dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Category Comparison</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} margin={{ bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" angle={-35} textAnchor="end" interval={0} />
              <YAxis />
              <Tooltip formatter={(v) => `$${v.toFixed(2)}`} />
              <Bar dataKey="amount" radius={[6,6,0,0]}>
                {barData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="category-breakdown">
        <h3>Category Breakdown</h3>
        <div className="breakdown-list">
          {statistics.categoryStats.map((item, i) => (
            <div key={item._id} className="breakdown-item">
              <div className="breakdown-info">
                <span className="category-color" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="category-name">{item._id}</span>
              </div>
              <div className="breakdown-stats">
                <span className="expense-count">{item.count} expenses</span>
                <span className="expense-total">${item.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;