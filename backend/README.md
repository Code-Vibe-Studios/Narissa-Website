# Narissa API

## Local prerequisites

- Java 17
- Maven 3.6.3 or newer
- A local MySQL server

## Database setup

Create a local database named `narissa`, then create a local MySQL user with access to it.

Copy the ignored local configuration template and replace the placeholder credentials:

```bash
cd backend
cp src/main/resources/application-local.example.yml src/main/resources/application-local.yml
```

`application-local.yml` is ignored by Git, so connection credentials remain only on your machine.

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

The next backend increment adds secure artist authentication, artwork creation/media upload, customer accounts, order requests, and enquiry workflows.
