import { Link, useNavigate } from 'react-router-dom';
import { adminApi } from '../api';
import { useState } from 'react';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await adminApi.login(form.email, form.password);
      if (result?.success) {
        navigate('/admin/customers');
      } else {
        setError(result?.message || 'Admin login failed');
      }
    } catch (err) {
      setError(err.message || 'Admin login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-screen admin-screen">
      <section className="auth-panel glass-panel">
        <p className="eyebrow">Administrator access</p>
        <h1>Admin console</h1>
        <p className="hero-copy">Review customers and manage accounts from a single panel.</p>

        <form className="form-stack" onSubmit={handleSubmit}>
          <label>
            Admin email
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
            {loading ? 'Signing in...' : 'Enter admin console'}
          </button>
        </form>

        <div className="auth-links">
          <Link to="/login">Customer login</Link>
        </div>
      </section>
    </div>
  );
}