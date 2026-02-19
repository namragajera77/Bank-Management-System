
window.onload = function() {
	fetch('/api/accounts/customer/1') // Replace 1 with logged-in customer ID
		.then(res => res.json())
		.then(accounts => {
			let rows = '';
			accounts.forEach(acc => {
				rows += `<tr><td>${acc.accountNumber}</td><td>${acc.type}</td><td>${acc.status}</td><td>${acc.balance}</td></tr>`;
			});
			document.getElementById('accountsList').innerHTML = rows;
		});
}

document.getElementById('createAccountForm').addEventListener('submit', function(e) {
	e.preventDefault();
	const data = {
		accountNumber: document.getElementById('accountNumber').value,
		balance: parseFloat(document.getElementById('balance').value),
		type: document.getElementById('type').value,
		status: document.getElementById('status').value,
		customerId: parseInt(document.getElementById('customerId').value)
	};
	fetch('/api/accounts', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(data)
	})
	.then(res => res.json())
	.then(acc => {
		alert('Account created!');
		window.location.reload();
	})
	.catch(err => alert('Account creation failed!'));
});
