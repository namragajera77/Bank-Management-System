<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html>
<head>
    <title>Transfer Money - MyBank</title>
    <link rel="stylesheet" href="/static/dashboard.css">
</head>
<body>
    <header class="site-header small">
        <div class="site-brand">
            <img src="https://img.icons8.com/fluency/48/bank.png" alt="Bank">
            <div>
                <h1>Transfer Money</h1>
                <p class="muted">Send money from your account</p>
            </div>
        </div>
        <div style="margin-left:auto">
            <a href="/dashboard" class="btn small">Back to Dashboard</a>
        </div>
    </header>
    <div class="container">
        <div class="transaction-forms" style="display:flex; justify-content:center; margin-bottom:32px;">
            <form id="transferForm" class="txn-form" style="background:#fff; border-radius:16px; box-shadow:0 2px 12px rgba(0,123,255,0.08); padding:32px 40px; min-width:350px; max-width:500px;">
                <h3 style="color:#007bff; margin-bottom:18px;">Transfer Money</h3>
                <!-- From Account selection removed: money always comes from current user's account -->
                <div style="margin-bottom:18px;">
                    <label for="toAccountNumber" style="font-weight:500;">To Account Number:</label><br>
                    <input type="text" id="toAccountNumber" name="toAccountNumber" required style="width:100%; padding:8px; border-radius:8px;" placeholder="Enter destination account number">
                </div>
                <div style="margin-bottom:18px;">
                    <label for="transferAmount" style="font-weight:500;">Amount:</label><br>
                    <input type="number" id="transferAmount" name="amount" min="1" step="0.01" required style="width:100%; padding:8px; border-radius:8px;">
                </div>
                <button type="submit" style="background:#007bff; color:#fff; border:none; border-radius:8px; padding:12px 32px; font-size:1.1rem; font-weight:600; cursor:pointer;">Transfer</button>
            </form>
        </div>
        <!-- recent transactions removed from transfer page -->
    </div>
    <script src="/static/transactions.js"></script>
</body>
</html>
