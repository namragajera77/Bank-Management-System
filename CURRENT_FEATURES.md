# Bank Management Project - Current Features

## Frontend Features (React + Vite)

### Authentication
- Customer login
- Customer registration
- Admin login
- Session-based authentication with protected page redirects

### Customer Banking Dashboard
- Dashboard with welcome section and quick stats
- Account summary cards
- Recent transaction preview
- Quick action shortcuts

### Account Management
- View all customer accounts
- Create new account
- Account listing with balance and status

### Fund Transfers & Transactions
- Transfer money between accounts
- Recent transactions page
- Account-wise transaction history

### Loan Module
- Loan listing page
- Apply loan page
- EMI calculator (principal, interest, tenure)
- Loan status tracking (PENDING, APPROVED, REJECTED, CLOSED)

### Investment Module
- Investment portfolio page
- Total invested and expected returns summary
- Investment type cards (FD, Mutual Fund, Gold, Bonds)

### Bill Module
- Bill payment dashboard
- Account-wise bill listing
- Pending/paid bill summaries
- Due amount overview

### Profile Module
- Customer profile view
- Editable profile form UI
- Security section UI

### Admin Module
- Admin customer listing page
- Customer search/filter support
- Customer deletion support

---

## Backend Features (Spring Boot)

### Authentication & Session APIs
- Customer login API
- Customer logout API
- Current logged-in user API
- Admin login API

### Core Banking APIs
- Account APIs (create, list, current customer accounts)
- Transaction APIs (transfer, history)
- Customer APIs
- Admin customer management APIs

### Loan APIs
- Apply for loan
- Get customer loans
- Get loan details
- EMI calculation endpoint
- Loan approval/rejection service logic

### Investment APIs
- Create investment
- Get customer investments
- Get investment details
- Return calculation logic

### Bill APIs
- Add bill
- Get account bills
- Get pending bills
- Pay bill
- Bill detail endpoint

### Data Model Entities
- Customer
- Account
- Transaction
- Loan
- LoanEMI
- Investment
- Bill

### Service Layer
- Loan service with EMI and lifecycle logic
- Investment service with returns calculation
- Bill service with payment flow and status updates

### Repositories
- CustomerRepository
- AccountRepository
- TransactionRepository
- LoanRepository
- LoanEMIRepository
- InvestmentRepository
- BillRepository

### Error Handling
- Centralized API exception handling via controller advice

---

## Technical Stack
- Backend: Spring Boot, Spring Data JPA, PostgreSQL
- Frontend: React, React Router, Vite
- Build: Maven (backend), npm (frontend)

---

## Notes
- Frontend build is currently successful.
- Backend compiles successfully with current code.
- Some profile update actions are currently UI-ready and can be connected to full backend update APIs in the next enhancement phase.
