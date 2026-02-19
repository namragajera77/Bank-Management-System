<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib uri="http://java.sun.com/jsp/jstl/core" prefix="c" %>
<!DOCTYPE html>
<html>
<head>
    <title>Admin Login</title>
    <link rel="stylesheet" href="/static/dashboard.css">
    <style>
        .login-panel{max-width:420px;margin:80px auto;background:#fff;padding:26px;border-radius:10px;box-shadow:0 8px 30px rgba(16,24,40,0.06)}
        .login-panel h2{margin-top:0}
        .form-row{margin-bottom:12px}
        input[type=text],input[type=password]{width:100%;padding:10px;border:1px solid #e6eef7;border-radius:6px}
        .error{color:#c9302c;margin-bottom:10px}
    </style>
</head>
<body>
    <main class="container">
        <div class="login-panel">
            <h2>Admin Login</h2>
            <c:if test="${not empty sessionScope.adminError}"><div class="error">${sessionScope.adminError}</div></c:if>
            <form method="post" action="/admin/login">
                <div class="form-row">
                    <label>Email</label>
                    <input type="text" name="email" value="" />
                </div>
                <div class="form-row">
                    <label>Password</label>
                    <input type="password" name="password" value="" />
                </div>
                <div class="form-row">
                    <button class="btn" type="submit">Login</button>
                </div>
            </form>
        </div>
    </main>
</body>
</html>
