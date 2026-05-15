document.addEventListener('DOMContentLoaded', function() {
    // Load current user's account details
    fetch('/api/accounts/current')
        .then(response => response.json())
        .then(account => {
            document.getElementById('fromAccount').value = account.accountNumber;
        })
        .catch(error => console.error('Error loading current account:', error));

    // Form submission handler
    document.getElementById('transferForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fromAccount = document.getElementById('fromAccount').value;
        const toAccount = document.getElementById('toAccount').value;
        const amount = document.getElementById('amount').value;
        
        // Validate inputs
        if (!fromAccount || !toAccount || !amount) {
            alert('Please fill in all fields');
            return;
        }

        // Create transfer request
        const transferData = {
            fromAccountNumber: fromAccount,
            toAccountNumber: toAccount,
            amount: parseFloat(amount)
        };

        // Send POST request to transfer endpoint
        fetch('/api/transactions/transfer', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(transferData)
        })
        .then(response => {
            if (!response.ok) {
                return response.text().then(text => { throw new Error(text) });
            }
            return response.json();
        })
        .then(data => {
            alert('Transfer successful!');
            // Optionally refresh account balance or redirect
            window.location.href = '/dashboard';
        })
        .catch(error => {
            alert('Transfer failed: ' + error.message);
        });
    });

    // Add validation for toAccount number as user types
    document.getElementById('toAccount').addEventListener('blur', function() {
        const accountNumber = this.value;
        if (accountNumber) {
            fetch(`/api/accounts/by-number/${accountNumber}`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Invalid account number');
                    }
                    return response.json();
                })
                .then(() => {
                    this.setCustomValidity('');
                })
                .catch(error => {
                    this.setCustomValidity('Invalid account number');
                });
        }
    });
});