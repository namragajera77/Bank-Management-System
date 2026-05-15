# 🏦 Bank Management System

A modern, full-stack banking application built with **Spring Boot** (backend) and **React** (frontend). Manage accounts, transfer money securely, and handle administrative operations with an intuitive web interface.

[![GitHub](https://img.shields.io/badge/GitHub-Bank%20Management-blue?logo=github)](https://github.com/namragajera77/Bank-Management-System)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [Configuration](#configuration)
- [API Endpoints](#api-endpoints)
- [Default Credentials](#default-credentials)
- [Database](#database)
- [Contributing](#contributing)

---

## ✨ Features

### 🧑‍💼 Customer Features
- **Account Management**
  - View account balances and details
  - Create new bank accounts
  - Multiple accounts per customer
  - View recent transactions per account

- **Money Transfer**
  - Secure transfer between accounts
  - Real-time balance updates
  - Transaction history tracking
  - Account validation

- **Transaction History**
  - View all transactions
  - Filter by account
  - Clear debit/credit visualization
  - Detailed transaction information

- **Bills & Investments**
  - View bills
  - View investments
  - Track financial portfolio

### 👨‍💻 Admin Features
- **Customer Management**
  - View all registered customers
  - Search customers
  - Delete customer accounts
  - View customer details and associated accounts

- **Admin Dashboard**
  - Overview of system statistics
  - Customer and account counts
  - Recent activity monitoring

- **Admin Authentication**
  - Secure login system
  - Session-based access control
  - Protected admin endpoints

### 🔒 Security
- Session-based authentication
- Password protection
- Secure API endpoints
- Input validation and sanitization

---

## 🛠 Tech Stack

### Backend
- **Java 21**
- **Spring Boot 3.5.6**
- **Spring Data JPA** (ORM)
- **Hibernate 6.6.29**
- **H2 Database** (Development)
- **PostgreSQL** (Optional for production)
- **Maven 3.9.11** (Build tool)
- **Lombok** (Code generation)

### Frontend
- **React 18.3.1**
- **React Router 6.26.2**
- **Vite 5.4.8** (Build tool)
- **Modern CSS** (Responsive design)

### DevOps
- **Git** (Version control)
- **GitHub** (Remote repository)

---

## 📁 Project Structure

\\\
Bank-Management-System/
│
├── backend/                              # Spring Boot backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/coding/java/LearningRESTAPIs/
│   │   │   │   ├── LearningRestapIsApplication.java    # Main entry point
│   │   │   │   ├── controller/                         # REST API controllers
│   │   │   │   ├── service/                            # Business logic
│   │   │   │   ├── repository/                         # Database access
│   │   │   │   ├── entity/                             # JPA entities
│   │   │   │   ├── dto/                                # Data transfer objects
│   │   │   │   ├── advice/                             # Exception handling
│   │   │   │   └── config/                             # Configuration classes
│   │   │   └── resources/
│   │   │       ├── application.properties              # Main config (not in Git)
│   │   │       └── application.properties.example      # Config template
│   │   └── test/                                        # Unit & integration tests
│   ├── pom.xml                                          # Maven build configuration
│   ├── mvnw.cmd                                         # Windows Maven wrapper
│   └── README.md                                        # Backend documentation
│
├── frontend/                             # React + Vite frontend
│   ├── src/
│   │   ├── components/                  # Reusable React components
│   │   │   └── AppLayout.jsx
│   │   ├── pages/                       # Page components (routed)
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── AccountsPage.jsx
│   │   │   ├── TransferPage.jsx
│   │   │   ├── BillsPage.jsx
│   │   │   ├── InvestmentsPage.jsx
│   │   │   ├── AdminLoginPage.jsx
│   │   │   ├── AdminCustomersPage.jsx
│   │   │   └── ProfilePage.jsx
│   │   ├── api.js                       # API client (axios/fetch)
│   │   ├── App.jsx                      # Main app component
│   │   ├── main.jsx                     # React entry point
│   │   └── styles.css                   # Global styles
│   ├── package.json                     # NPM dependencies
│   ├── vite.config.js                   # Vite configuration
│   ├── .env.example                     # Environment variables template
│   └── README.md                        # Frontend documentation
│
├── pom.xml                              # Root POM (for convenience)
├── mvnw.cmd                             # Windows Maven launcher
├── .gitignore                           # Git ignore rules
└── README.md                            # This file
\\\

---

## 📋 Prerequisites

### System Requirements
- **Windows / macOS / Linux**
- **Java 21** or higher
- **Node.js 18+** and **npm 9+**
- **Git**

### Verify Prerequisites
\\\ash
# Check Java version
java -version

# Check Node.js and npm
node --version
npm --version

# Check Git
git --version
\\\

---

## 🚀 Installation & Setup

### 1. Clone the Repository
\\\ash
git clone https://github.com/namragajera77/Bank-Management-System.git
cd Bank-Management-System
\\\

### 2. Backend Setup
\\\ash
# Navigate to backend directory
cd backend

# Copy configuration template
copy src\\main\\resources\\application.properties.example src\\main\\resources\\application.properties

# Edit application.properties if needed (optional for development with H2)
# For now, it's pre-configured to use H2 embedded database
\\\

### 3. Frontend Setup
\\\ash
# Navigate to frontend directory
cd ../frontend

# Copy environment template
copy .env.example .env

# Install dependencies
npm install
\\\

---

## ▶️ Running the Application

### Option 1: Run Both Services (Recommended)

**Terminal 1 - Start Backend:**
\\\ash
cd backend
.\\mvnw.cmd spring-boot:run
\\\
Backend will start on **http://localhost:8080**

**Terminal 2 - Start Frontend:**
\\\ash
cd frontend
npm run dev
\\\
Frontend will start on **http://localhost:5173**

### Option 2: Using Maven Directly (if Maven installed)
\\\ash
# Backend
mvn -f backend/pom.xml spring-boot:run

# Frontend (separate terminal)
cd frontend && npm run dev
\\\

### Access the Application
- **User Application**: http://localhost:5173
- **H2 Console**: http://localhost:8080/h2-console (development only)

---

## ⚙️ Configuration

### Backend Configuration
Edit \ackend/src/main/resources/application.properties\ to customize:

**Default (H2 - Development):**
\\\properties
spring.datasource.url=jdbc:h2:mem:bankdb;MODE=PostgreSQL;DB_CLOSE_DELAY=-1
spring.jpa.hibernate.ddl-auto=update
spring.h2.console.enabled=true
\\\

**PostgreSQL (Production):**
\\\properties
spring.datasource.url=jdbc:postgresql://localhost:5432/bankdb
spring.datasource.username=postgres
spring.datasource.password=your_password
\\\

### Frontend Configuration
Edit \rontend/.env\:
\\\env
VITE_API_URL=http://localhost:8080
\\\

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | \/api/auth/login\ | User login |
| POST | \/api/auth/register\ | User registration |
| POST | \/api/auth/logout\ | User logout |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | \/api/admin/login\ | Admin login |
| GET | \/api/admin/customers\ | Get all customers |
| DELETE | \/api/admin/customer/{id}\ | Delete customer |

### Accounts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | \/api/accounts\ | Get all accounts |
| POST | \/api/accounts\ | Create account |
| GET | \/api/accounts/{id}\ | Get account details |

### Transfers
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | \/api/transfers\ | Initiate transfer |
| GET | \/api/transfers/history\ | Get transfer history |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | \/api/dashboard\ | Get dashboard data |

---

## 🔐 Default Credentials

### Admin Login
\\\
Email: 12302130501038@gcet.ac.in
Password: advjava
\\\

### Creating Customer Accounts
1. Register a new customer using the register page
2. Login with registered credentials
3. Create bank accounts and start using the system

---

## 💾 Database

### H2 (Development - Default)
- **Type**: Embedded in-memory database
- **No setup required** - starts automatically
- **Access Console**: http://localhost:8080/h2-console
- **Credentials**: 
  - Username: \sa\
  - Password: (empty)

### PostgreSQL (Optional - Production)
1. Install PostgreSQL
2. Create database: \createdb bankdb\
3. Update \pplication.properties\ with connection details
4. Restart backend

---

## 📦 Build & Deployment

### Build Backend
\\\ash
cd backend
.\\mvnw.cmd -DskipTests package
\\\
Creates JAR in \ackend/target/\

### Build Frontend
\\\ash
cd frontend
npm run build
\\\
Creates optimized build in \rontend/dist/\

### Run Built JAR
\\\ash
java -jar backend/target/*.jar
\\\

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: \git checkout -b feature/your-feature\
3. Commit changes: \git commit -m 'Add your feature'\
4. Push to branch: \git push origin feature/your-feature\
5. Submit a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 📞 Support

For issues, questions, or suggestions:
- Open an [Issue](https://github.com/namragajera77/Bank-Management-System/issues)
- Check existing documentation in backend/README.md and frontend/README.md

---

## 🎯 Roadmap

- [ ] Email notifications for transactions
- [ ] Two-factor authentication
- [ ] Mobile app (React Native)
- [ ] Transaction analytics dashboard
- [ ] Loan application system
- [ ] Savings goals tracking
- [ ] API rate limiting
- [ ] Advanced security features

---

**Last Updated:** May 15, 2026  
**Repository:** https://github.com/namragajera77/Bank-Management-System
