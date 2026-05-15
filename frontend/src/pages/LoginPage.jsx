import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api';
import { useState } from 'react';

export function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await authApi.login(form.email, form.password);
      if (result?.success) {
        navigate('/dashboard');
      } else {
        setError(result?.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-screen">
      <section className="auth-panel glass-panel">
        <p className="eyebrow">Customer access</p>
        <h1>Welcome back</h1>
        <p className="hero-copy">Sign in to view balances, transfers, and recent activity.</p>

        <form className="form-stack" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </label>

          {error ? <p className="form-error">{error}</p> : null}

          <button className="button button-primary" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="auth-links">
          <Link to="/register">Create a customer account</Link>
          <Link to="/admin/login">Admin login</Link>
        </div>
      </section>
    </div>
  );
}