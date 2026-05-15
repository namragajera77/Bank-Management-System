

document.getElementById('transferForm').addEventListener('submit', async function(e) {
	e.preventDefault();
	// Assume fromAccountId is set in session/backend for current user
	const toAccountNumber = document.getElementById('toAccountNumber').value;
	const amount = document.getElementById('transferAmount').value;
	try {
		// Get current user's account ID from backend (AJAX call or session)
		const userAccountRes = await fetch('/api/accounts/current');
		const userAccount = await userAccountRes.json();
		if (!userAccount || !userAccount.id) throw new Error('Could not determine sender account.');

		// Get destination account ID by account number
		const destAccountRes = await fetch(`/api/accounts/by-number/${toAccountNumber}`);
		const destAccount = await destAccountRes.json();
		if (!destAccount || !destAccount.id) throw new Error('Destination account not found.');

		// Check account status first
		const statusRes = await fetch(`/api/accounts/${userAccount.id}`);
		const accountStatus = await statusRes.json();
		if (accountStatus.status !== 'Active') {
			throw new Error('Your account is not active. Please contact support.');
		}

		// Call transfer API
		const transferRes = await fetch(`/api/transactions/transfer/${userAccount.id}/${destAccount.id}`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ amount: parseFloat(amount) })
		});
		const transferData = await transferRes.json();
		if (transferRes.ok && transferData.message) {
			alert(transferData.message);
			window.location.reload();
		} else {
			const errorMsg = transferData.message || 'Transfer failed!';
			throw new Error(errorMsg);
		}
	} catch (err) {
		alert('Transfer failed: ' + err.message);
	}
});
