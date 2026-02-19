# Bank Management System - Mini Report

## Project Overview
A web-based banking system that allows customers to manage accounts and make transfers, while providing administrators with tools to oversee all banking operations.

## Core Features

### 1. Customer Features
- View account balances and transactions
- Transfer money between accounts
- Check transaction history
- Create new accounts

### 2. Admin Features
- View all customers and their accounts
- Search customers by name
- Delete customers and their data
- Monitor transactions

### 3. Security Features
- Secure login for customers and admin
- Protected money transfers
- Session management
- Data validation

## Technology Used
- Backend: Spring Boot with Java
- Database: JPA/Hibernate
- Frontend: JSP, JavaScript, CSS
- Architecture: MVC Pattern

## Key Components

### Database Entities
1. Customer (stores user details)
2. Account (manages bank accounts)
3. Transaction (records money transfers)
4. Role (handles user permissions)

### Main Controllers
1. DashboardController (customer view)
2. AccountController (account operations)
3. TransactionController (money transfers)
4. AdminController (admin operations)

## Implementation Details

### Money Transfer Process
1. Validate sender account
2. Check recipient account
3. Verify balance
4. Execute transfer
5. Update both accounts
6. Record transaction

### Admin Management
- Secure admin login (Email: 12302130501038@gcet.ac.in)
- Customer data management
- Account oversight
- Transaction monitoring

## Project Outcomes
- ✓ Secure banking operations
- ✓ User-friendly interface
- ✓ Admin control panel
- ✓ Transaction tracking
- ✓ Data consistency