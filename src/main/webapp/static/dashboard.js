
window.onload = function() {
	// Fetch accounts for total balance
	fetch('/api/accounts/customer/1') // Replace 1 with logged-in customer ID
		.then(res => res.json())
		.then(accounts => {
			let total = accounts.reduce((sum, acc) => sum + parseFloat(acc.balance), 0);
			document.getElementById('totalBalance').textContent = '$' + total.toFixed(2);
		});

	// Recent transactions are rendered server-side; no client-side overwrite needed
}
