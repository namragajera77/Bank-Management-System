import { useState, useEffect } from 'react';
import { api } from '../api';

export function ApplyLoanPage() {
  const [formData, setFormData] = useState({
    loanType: 'PERSONAL',
    loanAmount: 100000,
    rateOfInterest: 8.5,
    tenureMonths: 60,
    purpose: '',
    description: ''
  });
  const [customer, setCustomer] = useState(null);
  const [emiCalc, setEmiCalc] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchCustomer();
  }, []);

  useEffect(() => {
    calculateEMI();
  }, [formData.loanAmount, formData.rateOfInterest, formData.tenureMonths]);

  const fetchCustomer = async () => {
    try {
      const response = await api.get('/api/customers/current');
      if (response.status === 401) {
        window.location.href = '/login';
        return;
      }
      const data = await response.json();
      setCustomer(data);
    } catch (err) {
      console.error('Error fetching customer:', err);
    }
  };

  const calculateEMI = async () => {
    try {
      const response = await api.get(
        `/api/loans/calculate-emi?principal=${formData.loanAmount}&rate=${formData.rateOfInterest}&months=${formData.tenureMonths}`
      );
      const data = await response.json();
      if (data.success) {
        setEmiCalc(data);
      }
    } catch (err) {
      console.error('Error calculating EMI:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'loanAmount' || name === 'tenureMonths' ? parseInt(value) : 
              name === 'rateOfInterest' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/api/loans/apply', {
        ...formData,
        customerId: customer.id,
        principalAmount: formData.loanAmount
      });

      const data = await response.json();
      if (data.success) {
        setMessage('Loan application submitted successfully!');
        setTimeout(() => window.location.href = '/loans', 2000);
      } else {
        setMessage(data.message || 'Failed to apply for loan');
      }
    } catch (err) {
      setMessage('Error submitting loan application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Apply for Loan</h1>
      </div>

      {message && (
        <div style={{...styles.messageBox, backgroundColor: message.includes('success') ? '#E8F5E9' : '#FFEBEE'}}>
          {message}
        </div>
      )}

      <div style={styles.contentWrapper}>
        <div style={styles.formSection}>
          <h2>Loan Application Form</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label>Loan Type *</label>
              <select name="loanType" value={formData.loanType} onChange={handleChange} style={styles.input}>
                <option value="PERSONAL">Personal Loan</option>
                <option value="HOME">Home Loan</option>
                <option value="AUTO">Auto Loan</option>
                <option value="EDUCATION">Education Loan</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label>Loan Amount (₹) *</label>
              <input
                type="number"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                min="10000"
                max="5000000"
                step="10000"
                style={styles.input}
              />
            </div>

            <div style={styles.formRow}>
              <div style={{...styles.formGroup, flex: 1}}>
                <label>Interest Rate (%) *</label>
                <input
                  type="number"
                  name="rateOfInterest"
                  value={formData.rateOfInterest}
                  onChange={handleChange}
                  min="5"
                  max="20"
                  step="0.1"
                  style={styles.input}
                />
              </div>

              <div style={{...styles.formGroup, flex: 1, marginLeft: '15px'}}>
                <label>Tenure (Months) *</label>
                <input
                  type="number"
                  name="tenureMonths"
                  value={formData.tenureMonths}
                  onChange={handleChange}
                  min="12"
                  max="360"
                  step="12"
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.formGroup}>
              <label>Purpose of Loan</label>
              <input
                type="text"
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                placeholder="e.g., Home renovation, Education"
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label>Additional Details</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide any additional information..."
                style={{...styles.input, minHeight: '100px', fontFamily: 'Arial'}}
              />
            </div>

            <button type="submit" disabled={loading} style={styles.submitButton}>
              {loading ? 'Submitting...' : 'Apply for Loan'}
            </button>
          </form>
        </div>

        <div style={styles.calculatorSection}>
          <h2>EMI Calculator</h2>
          {emiCalc && emiCalc.success && (
            <div style={styles.calculatorBox}>
              <div style={styles.calcItem}>
                <label>Loan Amount</label>
                <p style={styles.calcValue}>₹ {(formData.loanAmount).toLocaleString()}</p>
              </div>
              <div style={styles.calcItem}>
                <label>Monthly EMI</label>
                <p style={{...styles.calcValue, color: '#1976D2', fontSize: '28px'}}>₹ {(emiCalc.monthlyEMI).toLocaleString()}</p>
              </div>
              <div style={styles.calcItem}>
                <label>Total Amount</label>
                <p style={styles.calcValue}>₹ {(emiCalc.totalAmount).toLocaleString()}</p>
              </div>
              <div style={styles.calcItem}>
                <label>Total Interest</label>
                <p style={{...styles.calcValue, color: '#F44336'}}>₹ {(emiCalc.totalInterest).toLocaleString()}</p>
              </div>
              <div style={styles.calcItem}>
                <label>Tenure</label>
                <p style={styles.calcValue}>{emiCalc.months} Months</p>
              </div>
            </div>
          )}
        </div>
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
  messageBox: {
    padding: '15px',
    borderRadius: '5px',
    marginBottom: '20px',
    color: '#333'
  },
  contentWrapper: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '30px'
  },
  formSection: {
    backgroundColor: '#FFF',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  form: {
    marginTop: '20px'
  },
  formGroup: {
    marginBottom: '20px'
  },
  formRow: {
    display: 'flex',
    gap: '15px'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '1px solid #DDD',
    borderRadius: '5px',
    fontSize: '14px',
    marginTop: '8px',
    fontFamily: 'Arial'
  },
  submitButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#1976D2',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '20px'
  },
  calculatorSection: {
    backgroundColor: '#F5F5F5',
    padding: '20px',
    borderRadius: '8px',
    height: 'fit-content'
  },
  calculatorBox: {
    backgroundColor: '#FFF',
    padding: '15px',
    borderRadius: '5px',
    marginTop: '15px'
  },
  calcItem: {
    marginBottom: '15px',
    paddingBottom: '12px',
    borderBottom: '1px solid #E8E8E8'
  },
  calcValue: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
    margin: '5px 0 0 0'
  }
};
