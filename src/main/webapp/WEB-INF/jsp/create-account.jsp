<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html>
<head>
    <title>Create Account - Bank App</title>
    <link rel="stylesheet" href="/static/styles.css">
</head>
<body>
    <div class="container">
        <h2>Create Your Bank Account</h2>
        <form id="createAccountForm" method="post">
            <input type="hidden" id="customerId" name="customerId" value="${customer != null ? customer.id : ''}">
            <label for="type">Account Type:</label>
            <select id="type" name="type" required>
                <option value="Savings">Savings</option>
                <option value="Current">Current</option>
            </select>
            <label for="balance">Initial Deposit:</label>
            <input type="number" id="balance" name="balance" min="0" step="0.01" required>
            <button type="submit">Create Account</button>
        </form>
    </div>
    <script src="/static/create-account.js"></script>
</body>
</html>
