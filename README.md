# Bank Management System

A modern web-based banking system built with Spring Boot that provides secure account management, money transfers, and administrative capabilities.

## Project Structure

```
BankManagement/
├── frontend/          # React + Vite frontend application
├── backend/           # Spring Boot backend application
├── pom.xml           # Root POM (for convenience, points to backend)
└── README.md         # This file
```

## Features

### Customer Features
- **Account Management**
  - View account balances and details
  - See recent transactions per account
  - Create new accounts
  - Multiple accounts per customer supported

- **Money Transfer**
  - Secure transfer between accounts
  - Real-time balance updates
  - Transaction history tracking
  - Instant validation of recipient account

- **Transaction History**
  - View recent transactions
  - Filter transactions by account
  - Clear debit/credit labeling
  - Detailed transaction descriptions

### Admin Features
- **Customer Management**
  - View all customers and their accounts
  - Search customers by name
  - Delete customers (with all related accounts and transactions)
  - Full customer details view

- **Admin Authentication**
  - Secure admin login system
  - Protected admin endpoints
  - Session-based authentication

### Security Features
- Session-based authentication
- Secure password handling
- Protected API endpoints
- Role-based access control

## Technical Stack

- **Backend**
  - Java Spring Boot
  - JPA/Hibernate for persistence
  - Spring MVC for web layer
  - Repository pattern for data access

- **Frontend**
  - JSP templates
  - Modern CSS with responsive design
  - Vanilla JavaScript for interactions
  - RESTful API integration

- **Database**
  - Relational database (via JPA)
  - Transaction support
  - Foreign key constraints

## Key Components

### Entities
- `Customer`: Stores user information and authentication details
- `Account`: Represents bank accounts with balance and status
- `Transaction`: Records money transfers between accounts
- `Role`: Defines user roles and permissions

### Controllers
- `DashboardController`: Serves the main customer dashboard
- `AccountController`: Handles account operations
- `TransactionController`: Manages money transfers
- `AdminController`: Provides admin functionality

### Services
- `AccountService`: Account management logic
- `TransactionService`: Transfer and transaction logic
- `CustomerService`: Customer management

### Repositories
- JPA repositories for data access
- Custom query methods for specific lookups
- Transaction management support

## User Interface

### Customer UI
- Modern dashboard with account cards
- Clean transaction history view
- Simple transfer form
- Responsive design for all devices

### Admin UI
- Customer management interface
- Search functionality
- Delete confirmation
- Clear data presentation

## Security Model

- **Customer Access**
  - Session-based authentication
  - Account ownership validation
  - Transfer amount validation

- **Admin Access**
  - Dedicated admin login
  - Protected admin endpoints
  - Full data management capabilities

## Getting Started

1. **Prerequisites**
   - Java JDK 17 or later
   - Maven
   - Your preferred SQL database

2. **Configuration**
   - Database connection in `application.properties`
   - Server port settings
   - Logging configuration

3. **Running the Application**

Run **Backend** (from repository root or inside `backend/` folder):

```bash
# From repo root
mvn -f backend/pom.xml spring-boot:run

# Or from backend folder
cd backend
./mvnw spring-boot:run
```

Run **Frontend** (from repository root):

```bash
cd frontend
npm install
npm run dev
```

The frontend will typically start at `http://localhost:5173` and the backend runs on `http://localhost:8080`.

4. **Default Admin Access**
   - Email: 12302130501038@gcet.ac.in
   - Password: advjava

## Key Features in Detail

### Money Transfer Process
1. Source account validation
2. Destination account validation
3. Balance check
4. Atomic transaction execution
5. Balance updates
6. Transaction record creation

### Account Management
- Account Types: Savings, Current
- Status tracking: Active, Closed, Frozen
- Balance management
- Creation date tracking
- Account number generation

### Transaction Tracking
- Date and time recording
- Amount tracking
- Source and destination accounts
- Transaction type labeling
- Clear description generation

## User Workflows

### Customer Workflow
1. Log in to account
2. View account dashboard
3. Check balances
4. Make transfers
5. View transaction history

### Admin Workflow
1. Access admin login
2. View customer list
3. Search for specific customers
4. Manage customer accounts
5. Delete customers if needed

## Data Management

### Customer Data
- Personal information
- Account associations
- Authentication details
- Role assignments

### Account Data
- Balance tracking
- Status management
- Transaction history
- Customer association

### Transaction Data
- Transfer details
- Account references
- Timestamp tracking
- Amount management

## Future Enhancements Possible

1. **Additional Features**
   - Statement generation
   - Account type management
   - Interest calculation
   - Scheduled transfers

2. **Security Enhancements**
   - Two-factor authentication
   - Enhanced password policies
   - Activity logging
   - IP-based restrictions

3. **UI Improvements**
   - Dark mode support
   - More data visualizations
   - Enhanced mobile experience
   - Bulk operations

4. **Administrative Tools**
   - Enhanced search capabilities
   - Batch operations
   - Audit logging
   - Report generation

## Contributing

This is a learning project demonstrating Spring Boot and web application development concepts.
Feel free to fork and enhance as needed for your use case.