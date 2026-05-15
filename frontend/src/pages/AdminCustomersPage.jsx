import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { adminApi, formatMoney } from '../api';
import { AppLayout } from '../components/AppLayout';

export function AdminCustomersPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadCustomers(search = '') {
    const data = await adminApi.customers(search);
    setCustomers(data);
  }

  useEffect(() => {
    let mounted = true;

    loadCustomers()
      .catch((err) => {
        if (err.status === 401 || err.message.includes('Unauthorized')) {
          navigate('/admin/login');
          return;
        }
        if (mounted) setError(err.message || 'Unable to load customers');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [navigate]);

  async function handleSearch(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loadCustomers(query);
    } catch (err) {
      setError(err.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      await adminApi.deleteCustomer(id);
      await loadCustomers(query);
    } catch (err) {
      setError(err.message || 'Delete failed');
    }
  }

  return (
    <AppLayout
      title="Admin customers"
      subtitle="Search customers, review linked accounts, and remove profiles when needed."
      actions={<Link to="/dashboard" className="button button-ghost">Back to app</Link>}
    >
      <section className="glass-panel form-panel">
        <form className="search-row" onSubmit={handleSearch}>
          <input
            placeholder="Search by customer name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="button button-primary" type="submit">Search</button>
        </form>
        {error ? <p className="form-error">{error}</p> : null}
      </section>

      {loading ? <div className="glass-panel">Loading customers...</div> : null}

      {!loading ? (
        <section className="admin-list">
          {customers.map((customer) => {
            const totalBalance = (customer.accounts || []).reduce(
              (sum, account) => sum + Number(account.balance || 0),
              0
            );

            return (
              <article key={customer.id} className="glass-panel admin-card">
                <div className="card-top">
                  <div>
                    <span className="eyebrow">Customer #{customer.id}</span>
                    <h3>{customer.name}</h3>
                  </div>
                  <button type="button" className="button button-small button-ghost" onClick={() => handleDelete(customer.id)}>
                    Delete
                  </button>
                </div>
                <div className="meta-row wrap">
                  <span>{customer.email}</span>
                  <span>{customer.phone || 'No phone'}</span>
                  <span>{customer.accounts?.length || 0} account(s)</span>
                </div>
                <p className="account-balance">{formatMoney(totalBalance)}</p>
                <div className="admin-accounts">
                  {(customer.accounts || []).map((account) => (
                    <div key={account.id} className="inline-chip">
                      {account.accountNumber} · {formatMoney(account.balance)} · {account.status}
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
          {customers.length === 0 ? (
            <div className="glass-panel empty-state">
              <h2>No matching customers</h2>
              <p>Try a different search term.</p>
            </div>
          ) : null}
        </section>
      ) : null}
    </AppLayout>
  );
}