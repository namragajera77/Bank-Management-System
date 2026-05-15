document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
    .then(async res => {
        let data;
        try {
            data = await res.json();
        } catch (err) {
            alert('Login failed! Invalid server response.');
            return;
        }
        if (res.ok && data && data.success) {
            window.location.href = '/dashboard';
        } else {
            alert('Login failed! ' + (data && data.message ? data.message : 'Invalid credentials.'));
     }
    })
    .catch(() => alert('Login failed! Network error.'));
});
