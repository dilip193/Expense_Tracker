import React, { useState, useEffect } from 'react';
import { expenseAPI } from '../../services/api';
import './Dashboard.css';

const CATEGORIES = [
  'Food & Dining','Transportation','Shopping','Entertainment',
  'Bills & Utilities','Healthcare','Education','Travel','Personal Care','Others'
];

const ManageExpenses = ({ onExpenseUpdated }) => {
  const [expenses,       setExpenses]       = useState([]);
  const [loading,        setLoading]        = useState(true);
  const [editingId,      setEditingId]      = useState(null);
  const [editForm,       setEditForm]       = useState({});
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchTerm,     setSearchTerm]     = useState('');

  useEffect(() => { fetchExpenses(); }, [filterCategory]);

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const params = filterCategory !== 'all' ? { category: filterCategory } : {};
      const res = await expenseAPI.getExpenses(params);
      setExpenses(res.data.expenses);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleEdit = (expense) => {
    setEditingId(expense._id);
    setEditForm({
      amount:   expense.amount,
      category: expense.category,
      date:     new Date(expense.date).toISOString().split('T')[0],
      notes:    expense.notes || '',
    });
  };

  const handleSaveEdit = async (id) => {
    try {
      await expenseAPI.updateExpense(id, editForm);
      setEditingId(null); setEditForm({});
      fetchExpenses();
      if (onExpenseUpdated) onExpenseUpdated();
    } catch { alert('Failed to update expense'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await expenseAPI.deleteExpense(id);
      fetchExpenses();
      if (onExpenseUpdated) onExpenseUpdated();
    } catch { alert('Failed to delete expense'); }
  };

  const filtered = expenses.filter(e => {
    const s = searchTerm.toLowerCase();
    return e.category.toLowerCase().includes(s)
        || (e.notes && e.notes.toLowerCase().includes(s))
        || e.amount.toString().includes(s);
  });

  if (loading) return <div className="section-container"><div className="loading-spinner">Loading expenses...</div></div>;

  return (
    <div className="section-container">
      <div className="section-header">
        <div><h2>📝 Manage Expenses</h2><p>Edit or delete your expense records</p></div>
      </div>

      <div className="manage-filters">
        <input type="text" placeholder="🔍 Search expenses..."
          value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input" />
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="filter-select">
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state"><p>No expenses found. Try adjusting your filters!</p></div>
      ) : (
        <div className="expenses-table">
          {filtered.map((expense) => (
            <div key={expense._id} className="expense-row">
              {editingId === expense._id ? (
                <div className="expense-edit-form">
                  <div className="edit-fields">
                    <input type="number" value={editForm.amount}
                      onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
                      placeholder="Amount" step="0.01" />
                    <select value={editForm.category}
                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <input type="date" value={editForm.date}
                      onChange={(e) => setEditForm({ ...editForm, date: e.target.value })} />
                    <input type="text" value={editForm.notes}
                      onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                      placeholder="Notes" />
                  </div>
                  <div className="edit-actions">
                    <button onClick={() => handleSaveEdit(expense._id)} className="btn-save">✅ Save</button>
                    <button onClick={() => setEditingId(null)} className="btn-cancel">✖ Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="expense-info">
                    <div className="expense-main">
                      <span className="expense-amount">${expense.amount.toFixed(2)}</span>
                      <span className="expense-category">{expense.category}</span>
                    </div>
                    <div className="expense-details">
                      <span className="expense-date">{new Date(expense.date).toLocaleDateString()}</span>
                      {expense.notes && <span className="expense-notes">{expense.notes}</span>}
                    </div>
                  </div>
                  <div className="expense-actions">
                    <button onClick={() => handleEdit(expense)} className="btn-edit">✏️ Edit</button>
                    <button onClick={() => handleDelete(expense._id)} className="btn-delete">🗑️ Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="manage-summary">
        <p>Showing {filtered.length} of {expenses.length} expenses</p>
      </div>
    </div>
  );
};

export default ManageExpenses;