import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [step, setStep]         = useState('email');
  const [email, setEmail]       = useState('');
  const [otp, setOtp]           = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      await authAPI.sendLoginOTP(email);
      setSuccess('OTP sent to your email!');
      setStep('otp');
    } catch (err) {
      if (err.response?.data?.redirect === 'signup') {
        alert('No email found');
        navigate('/signup');
      } else {
        setError(err.response?.data?.message || 'Failed to send OTP');
      }
    } finally { setLoading(false); }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await authAPI.verifyLoginOTP(email, otp);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user',  JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>💰 Expense Tracker</h1>
          <h2>Welcome Back</h2>
          <p>Track your expenses with ease</p>
        </div>

        {step === 'email' ? (
          <form onSubmit={handleSendOTP} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email" id="email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com" required
              />
            </div>
            {error   && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="auth-form">
            <div className="otp-info">
              <p>Enter the 6-digit code sent to</p>
              <strong>{email}</strong>
            </div>
            <div className="form-group">
              <label htmlFor="otp">OTP Code</label>
              <input
                type="text" id="otp" value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000" maxLength="6" required
              />
            </div>
            {error && <div className="error-message">{error}</div>}
            <button type="submit" className="btn-primary" disabled={loading || otp.length !== 6}>
              {loading ? 'Verifying...' : 'Verify & Login'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => setStep('email')}>
              Change Email
            </button>
          </form>
        )}

        <div className="auth-footer">
          <p>Don't have an account?{' '}
            <span onClick={() => navigate('/signup')} className="link">Sign Up</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;