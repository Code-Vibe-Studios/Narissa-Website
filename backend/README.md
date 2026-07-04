# Narissa API

## Local prerequisites

- Java 17
- Maven 3.6.3 or newer
- A local MySQL server

## Database setup

Create a local database named `narissa`. Create a local MySQL user with access to that database. Keep the connection settings in `src/main/resources/application-local.yml`, which is ignored by Git.

Use this shape for the local file:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/narissa?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
    username: your_local_mysql_user
    password: your_local_mysql_password
  jpa:
    hibernate:
      ddl-auto: validate
    open-in-view: false
  flyway:
    enabled: true
```

## Run

```bash
cd backend
mvn spring-boot:run
```

The first start applies the schema migrations and adds temporary gallery seed records for local frontend integration.

## First public endpoints

- `GET http://localhost:8080/api/v1/health`
- `GET http://localhost:8080/api/v1/public/artwork-categories`
- `GET http://localhost:8080/api/v1/public/artworks`
- `GET http://localhost:8080/api/v1/public/artworks/golden-pause`

The next backend increment adds admin artwork creation/media upload, customer accounts, order requests, and enquiry workflows.
