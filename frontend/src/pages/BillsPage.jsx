import { useState, useEffect } from 'react';
import { api } from '../api';

export function BillsPage() {
  const [bills, setBills] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    pending: 0,
    paid: 0,
    totalDue: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await api.get('/api/customers/current');
      if (response.status === 401) {
        window.location.href = '/login';
        return;
      }
      const data = await response.json();
      setAccounts(data.accounts || []);
      if (data.accounts && data.accounts.length > 0) {
        setSelectedAccount(data.accounts[0].id);
        fetchBills(data.accounts[0].id);
      }
    } catch (err) {
      console.error('Error:', err);
      setLoading(false);
    }
  };

  const fetchBills = async (accountId) => {
    try {
      const response = await api.get(`/api/bills/account/${accountId}`);
      const data = await response.json();
      if (data.success) {
        setBills(data.bills || []);
        setStats({
          pending: data.pendingBills?.length || 0,
          paid: data.bills?.filter(b => b.status === 'PAID').length || 0,
          totalDue: data.totalPendingAmount || 0
        });
      }
    } catch (err) {
      console.error('Error fetching bills:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAccountChange = (accountId) => {
    setSelectedAccount(accountId);
    fetchBills(accountId);
  };

  const getBillIcon = (type) => {
    const icons = {
      'ELECTRICITY': '⚡',
      'WATER': '💧',
      'MOBILE': '📱',
      'BROADBAND': '📡',
      'INSURANCE': '🛡️'
    };
    return icons[type] || '📄';
  };

  if (loading) return <div style={{textAlign: 'center', padding: '40px'}}>Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Bill Payments</h1>
      </div>

      <div style={styles.controls}>
        <label>Select Account: </label>
        <select value={selectedAccount || ''} onChange={(e) => handleAccountChange(Number(e.target.value))} style={styles.select}>
          {accounts.map(acc => (
            <option key={acc.id} value={acc.id}>
              {acc.accountNumber} - {acc.accountType}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Pending Bills</div>
          <div style={styles.statValue}>{stats.pending}</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Paid Bills</div>
          <div style={{...styles.statValue, color: '#4CAF50'}}>{stats.paid}</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Due</div>
          <div style={{...styles.statValue, color: '#F44336'}}>₹ {stats.totalDue.toLocaleString()}</div>
        </div>
      </div>

      <div style={styles.billsList}>
        {bills.length === 0 ? (
          <div style={styles.noData}>No bills found</div>
        ) : (
          <div style={styles.table}>
            <div style={styles.tableHeader}>
              <div style={{flex: 1}}>Bill Type</div>
              <div style={{flex: 1}}>Provider</div>
              <div style={{flex: 1}}>Amount</div>
              <div style={{flex: 1}}>Due Date</div>
              <div style={{flex: 1}}>Status</div>
            </div>
            {bills.map(bill => (
              <div key={bill.id} style={styles.tableRow}>
                <div style={{flex: 1}}>
                  <span style={styles.billIcon}>{getBillIcon(bill.billType)}</span>
                  {bill.billType}
                </div>
                <div style={{flex: 1}}>{bill.billProvider}</div>
                <div style={{flex: 1, fontWeight: 'bold'}}>₹ {(bill.billAmount).toLocaleString()}</div>
                <div style={{flex: 1}}>{new Date(bill.dueDate).toLocaleDateString()}</div>
                <div style={{flex: 1}}>
                  <span style={{...styles.statusBadge, backgroundColor: bill.status === 'PENDING' ? '#FFC107' : '#4CAF50'}}>
                    {bill.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '30px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  header: {
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #E8E8E8'
  },
  controls: {
    marginBottom: '20px',
    display: 'flex',
    gap: '10px',
    alignItems: 'center'
  },
  select: {
    padding: '10px',
    border: '1px solid #DDD',
    borderRadius: '5px',
    fontSize: '14px'
  },
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    marginBottom: '30px'
  },
  statCard: {
    backgroundColor: '#FFF',
    padding: '15px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  statLabel: {
    color: '#666',
    fontSize: '13px',
    marginBottom: '8px'
  },
  statValue: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1976D2'
  },
  billsList: {
    backgroundColor: '#FFF',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  table: {
    border: '1px solid #E0E0E0'
  },
  tableHeader: {
    display: 'flex',
    backgroundColor: '#F5F5F5',
    borderBottom: '2px solid #DDD',
    padding: '15px',
    fontWeight: 'bold',
    fontSize: '14px'
  },
  tableRow: {
    display: 'flex',
    borderBottom: '1px solid #E8E8E8',
    padding: '15px',
    alignItems: 'center',
    fontSize: '14px'
  },
  billIcon: {
    marginRight: '8px',
    fontSize: '18px'
  },
  statusBadge: {
    padding: '4px 8px',
    borderRadius: '4px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  noData: {
    padding: '40px',
    textAlign: 'center',
    color: '#999'
  }
};
