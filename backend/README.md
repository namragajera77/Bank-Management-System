# Backend Module

Spring Boot REST API backend for the Bank Management System.

## Quick Start

From this folder:

```bash
# Run the application
./mvnw spring-boot:run

# Or build a JAR
./mvnw clean package
```

The backend API will run on `http://localhost:8080`.

## Default Admin Credentials

- Email: `12302130501038@gcet.ac.in`
- Password: `advjava`

## Structure

- `src/main/java/` - Java source code (controllers, services, repositories, entities)
- `src/main/resources/` - Configuration files (application.properties)
- `src/main/webapp/` - Static web content
- `src/test/java/` - Test classes
- `pom.xml` - Maven configuration

## Building

```bash
./mvnw clean install
```

## Database

The application uses PostgreSQL by default. Ensure your database is running and configured in `src/main/resources/application.properties`.
