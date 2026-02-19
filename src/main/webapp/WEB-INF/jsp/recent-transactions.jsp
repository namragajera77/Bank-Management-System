<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<!DOCTYPE html>
<html>
<head>
    <title>Recent Transactions - MyBank</title>
    <link rel="stylesheet" href="/static/dashboard.css">
</head>
<body>
<header class="site-header small">
    <div class="site-brand">
        <img src="https://img.icons8.com/fluency/48/bank.png" alt="Bank">
        <div>
            <h1>Recent Transactions</h1>
            <p class="muted">Latest activity across your accounts</p>
        </div>
    </div>
    <div style="margin-left:auto">
        <a href="/dashboard" class="btn small">Back to Dashboard</a>
    </div>
</header>
<main class="container">
    <section class="content wide">
        <table class="bank-table full" id="txTable">
            <thead>
                <tr><th>Date</th><th>Type</th><th>Amount</th><th>Description</th></tr>
            </thead>
            <tbody>
                <c:forEach var="txn" items="${recentTransactions}">
                    <tr data-related="${txn.relatedToViewer}" data-desc="${txn.description}">
                        <td data-label="Date">${txn.date}</td>
                        <td data-label="Type">${txn.type}</td>
                        <td class="amount" data-label="Amount">$${txn.amount}</td>
                        <td data-label="Description">${txn.description}</td>
                    </tr>
                </c:forEach>
                <c:if test="${empty recentTransactions}"><tr><td colspan="4">No recent transactions</td></tr></c:if>
            </tbody>
        </table>
    </section>
</main>
</body>
</html>