import React, { useState } from 'react';
import { expenseAPI } from '../../services/api';
import './Dashboard.css';

const CATEGORIES = [
  'Food & Dining','Transportation','Shopping','Entertainment',
  'Bills & Utilities','Healthcare','Education','Travel',
  'Personal Care','Others',
];

const AddExpense = ({ onExpenseAdded }) => {
  const [formData, setFormData] = useState({
    amount: '', category: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type:'', text:'' });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type:'', text:'' });
    setLoading(true);
    try {
      await expenseAPI.addExpense(formData);
      setMessage({ type:'success', text:'Expense added successfully! 🎉' });
      setFormData({
        amount:'', category:'',
        date: new Date().toISOString().split('T')[0],
        notes:'',
      });
      if (onExpenseAdded) onExpenseAdded();
      setTimeout(() => setMessage({ type:'', text:'' }), 3000);
    } catch (err) {
      setMessage({ type:'error', text: err.response?.data?.message || 'Failed to add expense' });
    } finally { setLoading(false); }
  };

  return (
    <div className="section-container">
      <div className="section-header">
        <div>
          <h2>➕ Add New Expense</h2>
          <p>Track your spending by adding expense details</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-row">
          <div className="form-group">
            <label>Amount *</label>
            <div className="input-with-icon">
              <span className="currency-symbol">$</span>
              <input type="number" name="amount" value={formData.amount}
                onChange={handleChange} placeholder="0.00"
                step="0.01" min="0" required />
            </div>
          </div>
          <div className="form-group">
            <label>Date *</label>
            <input type="date" name="date" value={formData.date}
              onChange={handleChange}
              max={new Date().toISOString().split('T')[0]} required />
          </div>
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="">Select a category</option>
            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Notes (Optional)</label>
          <textarea name="notes" value={formData.notes} onChange={handleChange}
            placeholder="Add any additional details..." rows="4" maxLength="500" />
          <div className="char-count">{formData.notes.length}/500</div>
        </div>

        {message.text && (
          <div className={`message ${message.type}`}>{message.text}</div>
        )}

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Expense'}
        </button>
      </form>
    </div>
  );
};

export default AddExpense;