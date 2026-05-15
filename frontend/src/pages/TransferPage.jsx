import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { accountApi, authApi, formatMoney, transactionApi } from '../api';
import { AppLayout } from '../components/AppLayout';

export function TransferPage() {
  const navigate = useNavigate();
  const [currentAccount, setCurrentAccount] = useState(null);
  const [form, setForm] = useState({ toAccountNumber: '', amount: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        await authApi.me();
        const account = await accountApi.current();
        if (mounted) setCurrentAccount(account);
      } catch (err) {
        if (err.status === 401 || err.message.includes('not logged in')) {
          navigate('/login');
          return;
        }
        if (mounted) setError(err.message || 'Unable to load transfer form');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [navigate]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    setMessage('');

    try {
      const sender = currentAccount || await accountApi.current();
      const destination = await accountApi.byNumber(form.toAccountNumber.trim());
      const result = await transactionApi.transfer(sender.id, destination.id, Number(form.amount));
      setMessage(result?.message || 'Transfer completed successfully');
      setForm({ toAccountNumber: '', amount: '' });
    } catch (err) {
      setError(err.message || 'Transfer failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppLayout
      title="Transfer money"
      subtitle="Move funds from your current account to another account number."
    >
      <section className="transfer-grid">
        <article className="glass-panel transfer-summary">
          <p className="eyebrow">Sender account</p>
          <h2>{currentAccount ? currentAccount.accountNumber : 'Loading...'}</h2>
          <p>{currentAccount ? formatMoney(currentAccount.balance) : 'Fetching balance'}</p>
          <span className={`status-pill status-${String(currentAccount?.status || '').toLowerCase()}`}>
            {currentAccount?.status || 'Active'}
          </span>
        </article>

        <form className="glass-panel form-stack transfer-form" onSubmit={handleSubmit}>
          <label>
            Destination account number
            <input
              value={form.toAccountNumber}
              onChange={(e) => setForm({ ...form, toAccountNumber: e.target.value })}
              required
            />
          </label>
          <label>
            Amount
            <input
              type="number"
              min="1"
              step="0.01"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
            />
          </label>

          {message ? <p className="form-success">{message}</p> : null}
          {error ? <p className="form-error">{error}</p> : null}

          <button className="button button-primary" type="submit" disabled={submitting || loading}>
            {submitting ? 'Sending...' : 'Transfer money'}
          </button>
        </form>
      </section>
    </AppLayout>
  );
}