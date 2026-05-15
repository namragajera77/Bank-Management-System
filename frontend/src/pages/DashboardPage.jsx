import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { accountApi, authApi, formatDateTime, formatMoney, transactionApi } from '../api';
import { AppLayout } from '../components/AppLayout';

export function DashboardPage() {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const me = await authApi.me();
        const customerAccounts = await accountApi.listByCustomer(me.id);
        const accountsWithHistory = await Promise.all(
          customerAccounts.map(async (account) => ({
            ...account,
            recentTransactions: await transactionApi.byAccount(account.id)
          }))
        );

        const mergedTransactions = new Map();
        accountsWithHistory.flatMap((account) => account.recentTransactions || []).forEach((transaction) => {
          if (transaction?.id && !mergedTransactions.has(transaction.id)) {
            mergedTransactions.set(transaction.id, transaction);
          }
        });

        if (!mounted) return;

        setCustomer(me);
        setAccounts(accountsWithHistory);
        setRecentTransactions(
          [...mergedTransactions.values()].sort((left, right) => new Date(right.date) - new Date(left.date)).slice(0, 5)
        );
      } catch (err) {
        if (err.status === 401 || err.message.includes('not logged in')) {
          navigate('/login');
          return;
        }
        if (mounted) setError(err.message || 'Unable to load dashboard');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [navigate]);

  const totalBalance = accounts.reduce((sum, account) => sum + Number(account.balance || 0), 0);

  return (
    <AppLayout
      title={customer ? `Hello, ${customer.name}` : 'Dashboard'}
      subtitle={customer ? customer.email : 'A quick view of balances, accounts, and recent movement.'}
      actions={
        <>
          <Link to="/transactions" className="button button-primary">Transfer money</Link>
          <Link to="/create-account" className="button button-ghost">Open account</Link>
        </>
      }
    >
      {loading ? <div className="glass-panel surface-muted">Loading your banking overview...</div> : null}
      {error ? <div className="glass-panel surface-error">{error}</div> : null}

      {!loading && !error ? (
        <>
          <section className="stat-grid">
            <article className="glass-panel stat-card accent">
              <span>Total balance</span>
              <strong>{formatMoney(totalBalance)}</strong>
              <small>{accounts.length} account{accounts.length === 1 ? '' : 's'}</small>
            </article>
            <article className="glass-panel stat-card">
              <span>Primary contact</span>
              <strong>{customer?.phone || 'N/A'}</strong>
              <small>{customer?.address || 'No address on file'}</small>
            </article>
            <article className="glass-panel stat-card">
              <span>Recent activity</span>
              <strong>{recentTransactions.length}</strong>
              <small>Latest five transactions across your accounts</small>
            </article>
          </section>

          {accounts.length === 0 ? (
            <section className="glass-panel empty-state">
              <h2>No accounts yet</h2>
              <p>Create your first bank account to start transferring and tracking activity.</p>
              <Link to="/create-account" className="button button-primary">Open an account</Link>
            </section>
          ) : (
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
                  <div className="mini-actions">
                    <Link to="/transactions" className="button button-small">Transfer</Link>
                    <Link to="/recent-transactions" className="button button-small button-ghost">History</Link>
                  </div>
                </article>
              ))}
            </section>
          )}

          <section className="glass-panel table-panel">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Recent activity</p>
                <h2>Latest transactions</h2>
              </div>
              <Link to="/recent-transactions">View all</Link>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.length === 0 ? (
                    <tr>
                      <td colSpan="4">No transactions found.</td>
                    </tr>
                  ) : (
                    recentTransactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td>{formatDateTime(transaction.date)}</td>
                        <td>{formatMoney(transaction.amount)}</td>
                        <td>{transaction.type || 'Transfer'}</td>
                        <td>{transaction.description || 'Bank transfer'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : null}
    </AppLayout>
  );
}