<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html>
<head>
    <title>Accounts - Bank App</title>
    <link rel="stylesheet" href="/static/styles.css">
</head>
<body>
    <div class="container">
        <h2>Account Management</h2>
        <form id="createAccountForm" method="post" action="/api/accounts">
            <label for="accountNumber">Account Number:</label>
            <input type="text" id="accountNumber" name="accountNumber" required>
            <label for="balance">Initial Balance:</label>
            <input type="number" id="balance" name="balance" required>
            <label for="type">Account Type:</label>
            <select id="type" name="type">
                <option value="Savings">Savings</option>
                <option value="Current">Current</option>
            </select>
            <label for="status">Status:</label>
            <select id="status" name="status">
                <option value="Active">Active</option>
                <option value="Frozen">Frozen</option>
                <option value="Closed">Closed</option>
            </select>
            <label for="customerId">Customer ID:</label>
            <input type="number" id="customerId" name="customerId" required>
            <button type="submit">Create Account</button>
        </form>
        <h3>Your Accounts</h3>
        <table style="width:100%">
            <thead>
                <tr>
                    <th>Account Number</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Balance</th>
                </tr>
            </thead>
            <tbody id="accountsList">
                <!-- Accounts will be loaded here -->
            </tbody>
        </table>
        <a href="/dashboard">Back to Dashboard</a>
    </div>
    <script src="/static/accounts.js"></script>
</body>
</html>
