import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { accountApi, authApi } from '../api';
import { AppLayout } from '../components/AppLayout';

export function CreateAccountPage() {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [form, setForm] = useState({ type: 'Savings', balance: '0' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    authApi.me()
      .then((me) => {
        if (mounted) setCustomer(me);
      })
      .catch((err) => {
        if (err.status === 401 || err.message.includes('not logged in')) {
          navigate('/login');
          return;
        }
        if (mounted) setError(err.message || 'Unable to load form');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError('');

    try {
      await accountApi.create({
        customerId: customer.id,
        type: form.type,
        balance: Number(form.balance || 0),
        status: 'Active'
      });
      navigate('/accounts');
    } catch (err) {
      setError(err.message || 'Account creation failed');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppLayout
      title="Open a bank account"
      subtitle="Create a checking or savings account for the current customer profile."
    >
      <section className="glass-panel form-panel">
        {loading ? <p>Loading customer profile...</p> : null}
        {error ? <p className="form-error">{error}</p> : null}

        {!loading && customer ? (
          <form className="form-grid account-form" onSubmit={handleSubmit}>
            <label>
              Customer
              <input value={`${customer.name} (${customer.email})`} readOnly />
            </label>
            <label>
              Account type
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="Savings">Savings</option>
                <option value="Checking">Checking</option>
                <option value="Current">Current</option>
              </select>
            </label>
            <label>
              Opening balance
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.balance}
                onChange={(e) => setForm({ ...form, balance: e.target.value })}
              />
            </label>

            <button className="button button-primary span-2" type="submit" disabled={saving}>
              {saving ? 'Creating...' : 'Create account'}
            </button>
          </form>
        ) : null}
      </section>
    </AppLayout>
  );
}