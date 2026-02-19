<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<!DOCTYPE html>
<html>
<head>
    <title>Admin - Customers</title>
    <link rel="stylesheet" href="/static/dashboard.css">
</head>
<body>
    <header class="site-header">
        <div class="site-brand">
            <img src="https://img.icons8.com/fluency/48/bank.png" alt="Bank">
            <div><h1>Admin Console</h1></div>
        </div>
        <nav class="top-nav">
            <a href="/admin/customers" class="active">Customers</a>
            <a href="/logout" class="danger">Logout</a>
        </nav>
    </header>
    <main class="container">
        <section class="content">
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:12px">
                <input id="searchInput" placeholder="Search by name" style="flex:1;padding:10px;border-radius:8px;border:1px solid #e6eef7" />
                <button id="searchBtn" class="btn small">Search</button>
                <button id="refreshBtn" class="btn small">Refresh</button>
            </div>

            <div class="content wide">
                <table class="bank-table full" id="customersTable">
                    <thead>
                        <tr><th>Name</th><th>Email</th><th>Phone</th><th>Accounts</th><th>Actions</th></tr>
                    </thead>
                    <tbody id="customersBody"></tbody>
                </table>
            </div>
        </section>
    </main>
    <script src="/static/admin.js"></script>
</body>
</html>
