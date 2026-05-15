import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { accountApi, authApi, formatDateTime, formatMoney } from '../api';
import { AppLayout } from '../components/AppLayout';

export function AccountsPage() {
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function loadAccounts() {
    const me = await authApi.me();
    const data = await accountApi.listByCustomer(me.id);
    setAccounts(data);
  }

  useEffect(() => {
    let mounted = true;

    loadAccounts()
      .catch((err) => {
        if (err.status === 401 || err.message.includes('not logged in')) {
          navigate('/login');
          return;
        }
        if (mounted) setError(err.message || 'Unable to load accounts');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [navigate]);

  async function handleAction(action, id) {
    setMessage('');
    setError('');
    try {
      await action(id);
      await loadAccounts();
      setMessage('Account updated successfully');
    } catch (err) {
      setError(err.message || 'Account update failed');
    }
  }

  return (
    <AppLayout
      title="Accounts"
      subtitle="View and manage the accounts linked to your profile."
      actions={<Link to="/create-account" className="button button-primary">Open account</Link>}
    >
      {loading ? <div className="glass-panel">Loading accounts...</div> : null}
      {message ? <div className="glass-panel surface-success">{message}</div> : null}
      {error ? <div className="glass-panel surface-error">{error}</div> : null}

      {!loading ? (
        <section className="account-grid">
          {accounts.map((account) => (
            <article key={account.id} className="glass-panel account-card">
              <div className="card-top">
                <div>
                  <span className="eyebrow">Account</span>
                  <h3>{account.accountNumber}</h3>
                </div>
                <span className={`status-pill status-${String(account.status || '').toLowerCase()}`}>
                  {account.status || 'Unknown'}
                </span>
              </div>
              <div className="account-balance">{formatMoney(account.balance)}</div>
              <div className="meta-row">
                <span>Type: {account.type || 'N/A'}</span>
                <span>Created: {formatDateTime(account.createdDate)}</span>
              </div>
              <div className="mini-actions wrap">
                <button type="button" className="button button-small" onClick={() => handleAction(accountApi.close, account.id)}>
                  Close
                </button>
                <button type="button" className="button button-small button-ghost" onClick={() => handleAction(accountApi.freeze, account.id)}>
                  Freeze
                </button>
              </div>
            </article>
          ))}
          {accounts.length === 0 ? (
            <article className="glass-panel empty-state">
              <h2>No accounts yet</h2>
              <p>Create a bank account to begin using the app.</p>
            </article>
          ) : null}
        </section>
      ) : null}
    </AppLayout>
  );
}