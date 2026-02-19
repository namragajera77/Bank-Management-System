# Technical Stack Documentation

## Backend Framework
- **Spring Boot 3.x**
  - Spring MVC for web layer
  - Spring Data JPA for persistence
  - Spring Security concepts
  - Embedded Tomcat server

## Database Layer
- **JPA/Hibernate**
  - Entity management
  - Transaction handling
  - JPQL queries
  - Repository pattern

## Frontend Technologies
- **JSP (JavaServer Pages)**
  - JSTL for templating
  - Expression Language (EL)
  - Custom tags
  
- **JavaScript**
  - Vanilla JS for DOM manipulation
  - Fetch API for AJAX calls
  - JSON handling
  - Form validation

- **CSS**
  - Modern CSS3 features
  - Flexbox/Grid layouts
  - Responsive design
  - Custom variables

## Architecture Components

### 1. Data Layer
- **Entities**
  ```java
  - Customer
  - Account
  - Transaction
  - Role
  ```

- **Repositories**
  ```java
  - CustomerRepository
  - AccountRepository
  - TransactionRepository
  ```

### 2. Service Layer
- **Services**
  ```java
  - AccountService
  - TransactionService
  - CustomerService
  ```

### 3. Controller Layer
- **Controllers**
  ```java
  - DashboardController
  - AccountController
  - TransactionController
  - AdminController
  ```

## Design Patterns Used
1. **MVC Pattern**
   - Models (Entities)
   - Views (JSP pages)
   - Controllers (Spring MVC)

2. **Repository Pattern**
   - Data access abstraction
   - JPA implementations
   - Custom queries

3. **Service Layer Pattern**
   - Business logic encapsulation
   - Transaction management
   - DTO transformations

## API Structure
```
/api/
  ├── accounts/
  │   ├── GET /{id}
  │   ├── POST /
  │   └── GET /customer/{customerId}
  ├── transactions/
  │   ├── POST /transfer
  │   └── GET /recent
  └── admin/
      ├── GET /customers
      └── DELETE /customers/{id}
```

## Security Implementation
- Session-based authentication
- Protected endpoints
- Role-based access control
- Data validation

## Development Tools
- **IDE**: Spring Tool Suite/VS Code
- **Build Tool**: Maven
- **Version Control**: Git
- **Testing**: JUnit, Spring Test

## Dependencies
```xml
Core Dependencies:
- spring-boot-starter-web
- spring-boot-starter-data-jpa
- spring-boot-starter-tomcat
- jakarta.servlet.jsp.jstl
- tomcat-embed-jasper

Development Dependencies:
- spring-boot-starter-test
- lombok
```

## Project Structure
```
src/
├── main/
│   ├── java/
│   │   └── com/coding/java/LearningRESTAPIs/
│   │       ├── controller/
│   │       ├── service/
│   │       ├── repository/
│   │       ├── entity/
│   │       └── dto/
│   ├── resources/
│   │   └── application.properties
│   └── webapp/
│       ├── WEB-INF/
│       │   └── jsp/
│       └── static/
└── test/
    └── java/
```

## Database Schema
```sql
Key Tables:
- customers (id, name, email, password, phone, address)
- accounts (id, account_number, balance, type, status, customer_id)
- transactions (id, amount, date, from_account_id, to_account_id)
- roles (id, name)
```

## Environment Setup
- Java JDK 17+
- Maven 3.8+
- SQL Database
- Web browser with modern JavaScript support

## Best Practices Implemented
1. **Code Organization**
   - Package by feature
   - Clear separation of concerns
   - Consistent naming conventions

2. **Security**
   - Input validation
   - Session management
   - Error handling

3. **Performance**
   - Connection pooling
   - Lazy loading
   - Optimized queries

4. **Maintenance**
   - Code documentation
   - Modular design
   - Reusable components