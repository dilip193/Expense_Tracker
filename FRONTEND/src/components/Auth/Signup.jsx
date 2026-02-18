import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';
import './Auth.css';

const COUNTRIES = [
  'United States','India','United Kingdom','Canada','Australia',
  'Germany','France','Japan','China','Brazil','Mexico',
  'South Africa','Singapore','UAE','Other'
];

const Signup = () => {
  const navigate = useNavigate();
  const [step, setStep]       = useState('details');
  const [formData, setFormData] = useState({ name:'', email:'', country:'', mobile:'' });
  const [otp, setOtp]         = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      await authAPI.sendSignupOTP(formData.email);
      setSuccess('OTP sent to your email!');
      setStep('otp');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    } finally { setLoading(false); }
  };

  const handleCompleteSignup = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await authAPI.completeSignup({ ...formData, otp });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user',  JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>💰 Expense Tracker</h1>
          <h2>Create Account</h2>
          <p>Start tracking your expenses today</p>
        </div>

        {step === 'details' ? (
          <form onSubmit={handleSendOTP} className="auth-form">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="name" value={formData.name}
                onChange={handleChange} placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input type="email" name="email" value={formData.email}
                onChange={handleChange} placeholder="your.email@example.com" required />
            </div>
            <div className="form-group">
              <label>Country *</label>
              <select name="country" value={formData.country} onChange={handleChange} required>
                <option value="">Select your country</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Mobile Number (Optional)</label>
              <input type="tel" name="mobile" value={formData.mobile}
                onChange={handleChange} placeholder="+1 234 567 8900" />
            </div>
            {error   && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send Verification Code'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleCompleteSignup} className="auth-form">
            <div className="otp-info">
              <p>Enter the 6-digit code sent to</p>
              <strong>{formData.email}</strong>
            </div>
            <div className="form-group">
              <label>OTP Code</label>
              <input type="text" value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g,'').slice(0,6))}
                placeholder="000000" maxLength="6" required />
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="btn-primary" disabled={loading || otp.length !== 6}>
              {loading ? 'Creating Account...' : 'Complete Registration'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => setStep('details')}>
              Change Details
            </button>
          </form>
        )}

        <div className="auth-footer">
          <p>Already have an account?{' '}
            <span onClick={() => navigate('/login')} className="link">Login</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;