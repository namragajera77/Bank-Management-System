<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Money Transfer</title>
    <link rel="stylesheet" href="/css/style.css">
</head>
<body>
    <div class="container">
        <h2>Money Transfer</h2>
        <form id="transferForm" class="transfer-form">
            <div class="form-group">
                <label for="fromAccount">From Account:</label>
                <input type="text" id="fromAccount" name="fromAccount" readonly class="form-control">
            </div>
            
            <div class="form-group">
                <label for="toAccount">To Account:</label>
                <input type="text" id="toAccount" name="toAccount" required class="form-control"
                       pattern="[0-9]{12}" title="Please enter a valid 12-digit account number">
            </div>
            
            <div class="form-group">
                <label for="amount">Amount:</label>
                <input type="number" id="amount" name="amount" required class="form-control"
                       min="0.01" step="0.01">
            </div>
            
            <button type="submit" class="btn btn-primary">Transfer</button>
        </form>
    </div>

    <script src="/js/transactions.js"></script>
</body>
</html>