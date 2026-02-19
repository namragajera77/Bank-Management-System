<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<!DOCTYPE html>
<html>
<head>
    <title>Dashboard - Bank App</title>
    <link rel="stylesheet" href="/static/dashboard.css">
</head>
<body>
    <header class="site-header">
        <div class="site-brand">
            <img src="https://img.icons8.com/fluency/48/bank.png" alt="Bank">
            <div>
                <h1>MyBank</h1>
            </div>
        </div>
        <nav class="top-nav">
            <a href="/dashboard" class="active">Dashboard</a>
            <a href="/transactions">Transfer a money</a>
            <a href="/recent-transactions">Recent Transactions</a>
            <a href="/logout" class="danger">Logout</a>
        </nav>
    </header>

    <main class="container simple">
        <section class="content">
            <div class="customer-panel elegant">
                <div class="profile-compact">
                    <img src="https://img.icons8.com/fluency/48/user-male-circle.png" alt="User" />
                    <div class="profile-meta">
                        <div class="name">${customer != null ? customer.name : 'Guest'}</div>
                        <div class="muted">${customer != null ? customer.email : ''}</div>
                    </div>
                </div>
                <div class="actions">
                    <a class="btn" href="/transactions">New Transfer</a>
                    <a class="btn small" href="/recent-transactions">History</a>
                </div>
            </div>

            <div class="overview-grid enhanced">
                <c:forEach var="account" items="${accounts}">
                    <div class="account-card">
                        <div class="acc-top">
                            <div class="acc-number">${account.accountNumber}</div>
                            <div class="acc-type">${account.type}</div>
                        </div>
                        <div class="acc-balance">$${account.balance}</div>
                        <div class="acc-status ${account.status == 'Active' ? 'active' : (account.status == 'Closed' ? 'closed' : '')}">${account.status}</div>
                        <div class="acc-last">Created: <span>${account.createdDate}</span></div>
                    </div>
                </c:forEach>
            </div>
        </section>
    </main>
    <script src="/static/dashboard.js"></script>
</body>
</html>
