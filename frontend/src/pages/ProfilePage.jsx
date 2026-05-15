import { useState, useEffect } from 'react';
import { api } from '../api';

export function ProfilePage() {
  const [customer, setCustomer] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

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
      setFormData({
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        email: data.email || '',
        phone: data.phone || '',
        address: data.address || '',
        city: data.city || '',
        state: data.state || '',
        pincode: data.pincode || ''
      });
    } catch (err) {
      console.error('Error fetching customer:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Update profile logic would go here
    setMessage('Profile updated successfully!');
    setEditing(false);
    setTimeout(() => setMessage(''), 3000);
  };

  if (loading) return <div style={{textAlign: 'center', padding: '40px'}}>Loading...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>My Profile</h1>
        {!editing && <button onClick={() => setEditing(true)} style={styles.editButton}>Edit Profile</button>}
      </div>

      {message && <div style={styles.messageBox}>{message}</div>}

      <div style={styles.contentWrapper}>
        <div style={styles.profileCard}>
          <div style={styles.profileHeader}>
            <div style={styles.avatar}>{customer?.firstName?.charAt(0)}{customer?.lastName?.charAt(0)}</div>
            <div style={styles.profileInfo}>
              <h2>{customer?.firstName} {customer?.lastName}</h2>
              <p>{customer?.email}</p>
            </div>
          </div>

          {editing ? (
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGrid}>
                <div style={styles.formGroup}>
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled
                    style={{...styles.input, backgroundColor: '#F0F0F0'}}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label>Phone</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={{...styles.formGroup, gridColumn: '1 / -1'}}>
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label>City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label>State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.formGroup}>
                  <label>Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
              </div>

              <div style={styles.buttonGroup}>
                <button type="submit" style={styles.saveButton}>Save Changes</button>
                <button type="button" onClick={() => setEditing(false)} style={styles.cancelButton}>Cancel</button>
              </div>
            </form>
          ) : (
            <div style={styles.detailsGrid}>
              <div style={styles.detailItem}>
                <label>Email</label>
                <p>{customer?.email}</p>
              </div>
              <div style={styles.detailItem}>
                <label>Phone</label>
                <p>{customer?.phone}</p>
              </div>
              <div style={styles.detailItem}>
                <label>Address</label>
                <p>{customer?.address || 'Not provided'}</p>
              </div>
              <div style={styles.detailItem}>
                <label>City</label>
                <p>{customer?.city || 'Not provided'}</p>
              </div>
              <div style={styles.detailItem}>
                <label>State</label>
                <p>{customer?.state || 'Not provided'}</p>
              </div>
              <div style={styles.detailItem}>
                <label>Pincode</label>
                <p>{customer?.pincode || 'Not provided'}</p>
              </div>
            </div>
          )}
        </div>

        <div style={styles.securityCard}>
          <h3>Security</h3>
          <div style={styles.securityItem}>
            <label>Password</label>
            <p>Last changed: 30 days ago</p>
            <button style={styles.changePasswordBtn}>Change Password</button>
          </div>
          <div style={styles.securityItem}>
            <label>Account Status</label>
            <p style={{color: '#4CAF50', fontWeight: 'bold'}}>Active</p>
          </div>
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
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    paddingBottom: '20px',
    borderBottom: '2px solid #E8E8E8'
  },
  editButton: {
    padding: '10px 20px',
    backgroundColor: '#1976D2',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  messageBox: {
    backgroundColor: '#E8F5E9',
    color: '#2E7D32',
    padding: '15px',
    borderRadius: '5px',
    marginBottom: '20px'
  },
  contentWrapper: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '25px'
  },
  profileCard: {
    backgroundColor: '#FFF',
    padding: '25px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  profileHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '25px',
    paddingBottom: '20px',
    borderBottom: '1px solid #E8E8E8'
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    backgroundColor: '#1976D2',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '28px',
    fontWeight: 'bold'
  },
  profileInfo: {
    flex: 1
  },
  form: {},
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '15px',
    marginBottom: '20px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column'
  },
  input: {
    padding: '10px',
    border: '1px solid #DDD',
    borderRadius: '5px',
    fontSize: '14px',
    marginTop: '5px'
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '15px'
  },
  detailItem: {
    padding: '12px',
    backgroundColor: '#F9F9F9',
    borderRadius: '5px'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    marginTop: '20px'
  },
  saveButton: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  cancelButton: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#999',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  securityCard: {
    backgroundColor: '#FFF',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    height: 'fit-content'
  },
  securityItem: {
    marginBottom: '15px',
    paddingBottom: '15px',
    borderBottom: '1px solid #E8E8E8'
  },
  changePasswordBtn: {
    marginTop: '8px',
    padding: '8px 15px',
    backgroundColor: '#1976D2',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '13px'
  }
};
