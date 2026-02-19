document.getElementById('createAccountForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const type = document.getElementById('type').value;
    const balance = document.getElementById('balance').value;
    const customerId = document.getElementById('customerId').value;
    fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, balance, customerId })
    })
    .then(res => res.json())
    .then(data => {
        
        if (data && data.id) {
            alert('Account created successfully!');
            window.location.href = '/dashboard';
        } else {
            alert('Account creation failed!');
        }
    })
    .catch(() => alert('Account creation failed!'));
});
