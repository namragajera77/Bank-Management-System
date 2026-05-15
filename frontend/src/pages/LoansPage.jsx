import { useState, useEffect } from 'react';
import { api } from '../api';

export function LoansPage() {
  const [loans, setLoans] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCustomer();
  }, []);

  const fetchCustomer = async () => {
    try {
      const response = await api.get('/api/customers/current');
      if (response.status === 401) {
        window.location.href = '/login';
        return;
      }
      const data = await response.json();
      setCustomer(data);
      fetchLoans(data.id);
    } catch (err) {
      setError('Failed to load customer data');
      setLoading(false);
    }
  };

  const fetchLoans = async (customerId) => {
    try {
      const response = await api.get(`/api/loans/my-loans/${customerId}`);
      if (response.status === 401) {
        window.location.href = '/login';
        return;
      }
      const data = await response.json();
      setLoans(data.loans || []);
    } catch (err) {
      setError('Failed to load loans');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'APPROVED': '#4CAF50',
      'PENDING': '#FFC107',
      'REJECTED': '#F44336',
      'CLOSED': '#9E9E9E'
    };
    return colors[status] || '#2196F3';
  };

  if (loading) return <div style={{textAlign: 'center', padding: '40px'}}>Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>My Loans</h1>
        <a href="/apply-loan" style={styles.applyButton}>Apply New Loan</a>
      </div>

      {error && <div style={styles.errorBox}>{error}</div>}

      <div style={styles.cardContainer}>
        {loans.length === 0 ? (
          <div style={styles.noDataBox}>
            <p>No loans found. <a href="/apply-loan">Apply for a loan now!</a></p>
          </div>
        ) : (
          loans.map(loan => (
            <div key={loan.id} style={styles.loanCard}>
              <div style={styles.cardHeader}>
                <div>
                  <h3>{loan.loanType}</h3>
                  <p style={{color: '#666', fontSize: '14px'}}>Loan ID: {loan.id}</p>
                </div>
                <span style={{...styles.statusBadge, backgroundColor: getStatusColor(loan.status)}}>
                  {loan.status}
                </span>
              </div>

              <div style={styles.cardGrid}>
                <div style={styles.gridItem}>
                  <label>Loan Amount</label>
                  <p>₹ {(loan.loanAmount || 0).toLocaleString()}</p>
                </div>
                <div style={styles.gridItem}>
                  <label>Monthly EMI</label>
                  <p>₹ {(loan.monthlyEMI || 0).toLocaleString()}</p>
                </div>
                <div style={styles.gridItem}>
                  <label>Interest Rate</label>
                  <p>{loan.rateOfInterest}% p.a.</p>
                </div>
                <div style={styles.gridItem}>
                  <label>Tenure</label>
                  <p>{loan.tenureMonths} Months</p>
                </div>
                <div style={styles.gridItem}>
                  <label>Amount Paid</label>
                  <p>₹ {(loan.amountPaid || 0).toLocaleString()}</p>
                </div>
                <div style={styles.gridItem}>
                  <label>Remaining</label>
                  <p>₹ {(loan.remainingAmount || 0).toLocaleString()}</p>
                </div>
              </div>

              {loan.status === 'APPROVED' && (
                <div style={styles.progressBar}>
                  <div style={{...styles.progressFill, width: `${((loan.amountPaid / loan.loanAmount) * 100).toFixed(0)}%`}}></div>
                </div>
              )}
            </div>
          ))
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
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #E8E8E8'
  },
  applyButton: {
    backgroundColor: '#1976D2',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '5px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer'
  },
  cardContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(450px, 1fr))',
    gap: '20px'
  },
  loanCard: {
    backgroundColor: '#FFF',
    border: '1px solid #E0E0E0',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '15px',
    borderBottom: '1px solid #F0F0F0',
    paddingBottom: '10px'
  },
  statusBadge: {
    padding: '5px 12px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '15px',
    marginBottom: '15px'
  },
  gridItem: {
    padding: '10px',
    backgroundColor: '#F9F9F9',
    borderRadius: '5px'
  },
  progressBar: {
    height: '8px',
    backgroundColor: '#E0E0E0',
    borderRadius: '4px',
    overflow: 'hidden',
    marginTop: '15px'
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    transition: 'width 0.3s ease'
  },
  errorBox: {
    backgroundColor: '#FFEBEE',
    color: '#C62828',
    padding: '15px',
    borderRadius: '5px',
    marginBottom: '20px'
  },
  noDataBox: {
    gridColumn: '1 / -1',
    padding: '40px',
    textAlign: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: '8px'
  }
};
