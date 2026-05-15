import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { accountApi, authApi, formatDateTime, formatMoney, transactionApi } from '../api';
import { AppLayout } from '../components/AppLayout';

export function RecentTransactionsPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const me = await authApi.me();
        const accounts = await accountApi.listByCustomer(me.id);
        const allTransactions = await Promise.all(accounts.map((account) => transactionApi.byAccount(account.id)));
        const unique = new Map();

        allTransactions.flat().forEach((transaction) => {
          if (transaction?.id && !unique.has(transaction.id)) {
            unique.set(transaction.id, transaction);
          }
        });

        if (mounted) {
          setRows([...unique.values()].sort((left, right) => new Date(right.date) - new Date(left.date)));
        }
      } catch (err) {
        if (err.status === 401 || err.message.includes('not logged in')) {
          navigate('/login');
          return;
        }
        if (mounted) setError(err.message || 'Unable to load history');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [navigate]);

  return (
    <AppLayout
      title="Recent transactions"
      subtitle="A consolidated history across all your accounts."
    >
      <section className="glass-panel table-panel">
        {loading ? <p>Loading transactions...</p> : null}
        {error ? <p className="form-error">{error}</p> : null}
        {!loading && !error ? (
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
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan="4">No transactions available.</td>
                  </tr>
                ) : (
                  rows.map((transaction) => (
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
        ) : null}
      </section>
    </AppLayout>
  );
}