import { useState, useEffect } from 'react';
import { api } from '../api';

export function InvestmentsPage() {
  const [investments, setInvestments] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalInvested: 0,
    totalReturns: 0,
    activeInvestments: 0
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
      setCustomer(data);
      fetchInvestments(data.id);
    } catch (err) {
      console.error('Error:', err);
      setLoading(false);
    }
  };

  const fetchInvestments = async (customerId) => {
    try {
      const response = await api.get(`/api/investments/my-investments/${customerId}`);
      const data = await response.json();
      if (data.success) {
        setInvestments(data.investments || []);
        setStats({
          totalInvested: data.totalInvested || 0,
          totalReturns: data.totalExpectedReturns || 0,
          activeInvestments: data.investments?.filter(inv => inv.status === 'ACTIVE').length || 0
        });
      }
    } catch (err) {
      console.error('Error fetching investments:', err);
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type) => {
    const icons = {
      'FIXED_DEPOSIT': '🏦',
      'MUTUAL_FUND': '📈',
      'GOLD': '💎',
      'BONDS': '📊'
    };
    return icons[type] || '💰';
  };

  if (loading) return <div style={{textAlign: 'center', padding: '40px'}}>Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Investment Portfolio</h1>
      </div>

      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Invested</div>
          <div style={styles.statValue}>₹ {stats.totalInvested.toLocaleString()}</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Expected Returns</div>
          <div style={{...styles.statValue, color: '#4CAF50'}}>₹ {stats.totalReturns.toLocaleString()}</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Active Investments</div>
          <div style={styles.statValue}>{stats.activeInvestments}</div>
        </div>
      </div>

      <div style={styles.investmentsList}>
        <h2>Your Investments</h2>
        {investments.length === 0 ? (
          <div style={styles.noData}>No investments found</div>
        ) : (
          <div style={styles.grid}>
            {investments.map(inv => (
              <div key={inv.id} style={styles.investmentCard}>
                <div style={styles.cardTop}>
                  <span style={styles.icon}>{getTypeIcon(inv.investmentType)}</span>
                  <h3>{inv.investmentType}</h3>
                </div>
                <div style={styles.cardDetails}>
                  <div style={styles.detailRow}>
                    <label>Amount</label>
                    <p>₹ {(inv.investmentAmount).toLocaleString()}</p>
                  </div>
                  <div style={styles.detailRow}>
                    <label>Interest Rate</label>
                    <p>{inv.interestRate}% p.a.</p>
                  </div>
                  <div style={styles.detailRow}>
                    <label>Expected Returns</label>
                    <p style={{color: '#4CAF50', fontWeight: 'bold'}}>₹ {(inv.expectedReturns || 0).toLocaleString()}</p>
                  </div>
                  <div style={styles.detailRow}>
                    <label>Status</label>
                    <p style={{color: inv.status === 'ACTIVE' ? '#4CAF50' : '#666'}}>{inv.status}</p>
                  </div>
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
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '30px'
  },
  statCard: {
    backgroundColor: '#FFF',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center'
  },
  statLabel: {
    color: '#666',
    fontSize: '14px',
    marginBottom: '10px'
  },
  statValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1976D2'
  },
  investmentsList: {
    marginTop: '30px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
    marginTop: '15px'
  },
  investmentCard: {
    backgroundColor: '#FFF',
    border: '1px solid #E0E0E0',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '15px',
    paddingBottom: '12px',
    borderBottom: '1px solid #E8E8E8'
  },
  icon: {
    fontSize: '32px'
  },
  cardDetails: {
    marginTop: '12px'
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
    fontSize: '14px'
  },
  noData: {
    padding: '30px',
    textAlign: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: '8px'
  }
};
