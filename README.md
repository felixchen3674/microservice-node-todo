# Microservice Node.js Todo App

A learning project demonstrating microservice architecture with Node.js, Express, TypeScript, and PostgreSQL.

## Architecture

```
┌─────────────┐
│ API Gateway │ :3000
│  (Express)  │
└──────┬──────┘
       │
  ┌────┼────────────────┐
  │    │                 │
  ▼    ▼                 ▼
┌────┐ ┌────┐     ┌──────────┐
│User│ │Todo│     │ Category │
│Svc │ │Svc │     │   Svc    │
│3001│ │3002│     │   3003   │
└──┬─┘ └──┬─┘     └────┬─────┘
   │      │            │
   └──────┼────────────┘
          ▼
    ┌──────────┐
    │PostgreSQL│
    │  :5432   │
    └──────────┘
```

## Quick Start

### Prerequisites
- Docker & Docker Compose

### Run

```bash
docker-compose up --build
```

All services will start automatically. The API Gateway is available at `http://localhost:3000`.

## API Endpoints

All endpoints are prefixed with `/api/v1` and accessed through the API Gateway on port 3000.

### Auth (Public)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Login and get JWT token |

### Users (Private - requires Bearer token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/users/profile` | Get current user profile |
| PUT | `/api/v1/users/profile` | Update current user profile |

### Todos (Private)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/todos` | Create a todo |
| GET | `/api/v1/todos` | List your todos |
| GET | `/api/v1/todos/:id` | Get a specific todo |
| PUT | `/api/v1/todos/:id` | Update a todo |
| DELETE | `/api/v1/todos/:id` | Delete a todo |

### Categories (Private)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/categories` | Create a category |
| GET | `/api/v1/categories` | List your categories |
| GET | `/api/v1/categories/:id` | Get a specific category |
| PUT | `/api/v1/categories/:id` | Update a category |
| DELETE | `/api/v1/categories/:id` | Delete a category |

### Admin (Private - requires admin role)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/admin/users` | List all users |
| GET | `/api/v1/admin/todos` | List all todos from all users |

## Testing with Postman

### 1. Register a user
```
POST http://localhost:3000/api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

### 2. Login
```
POST http://localhost:3000/api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```
Copy the `token` from the response.

### 3. Use protected endpoints
Add header: `Authorization: Bearer <your-token>`

### 4. Create a category
```
POST http://localhost:3000/api/v1/categories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Work",
  "description": "Work-related tasks"
}
```

### 5. Create a todo
```
POST http://localhost:3000/api/v1/todos
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Learn microservices",
  "description": "Build a todo app with microservice architecture",
  "categoryId": 1
}
```

### Making a user admin
Connect to the database and run:
```sql
UPDATE users SET role = 'admin' WHERE email = 'user@example.com';
```

To connect to the database:
```bash
docker exec -it microservice-node-todo-postgres-1 psql -U postgres -d microservice_todo
```

## Project Structure

```
├── docker-compose.yml
├── api-gateway/          # Routes requests to services
│   └── src/index.ts
├── user-service/         # Auth, profiles, admin
│   └── src/
│       ├── config/       # Database config
│       ├── entities/     # TypeORM entities
│       ├── repositories/ # Data access layer
│       ├── services/     # Business logic
│       ├── controllers/  # Request handlers
│       ├── middleware/    # Auth, validation, errors
│       ├── validation/   # Yup schemas
│       └── routes/       # Express routes
├── todo-service/         # CRUD todos
│   └── src/              # (same layered structure)
└── category-service/     # CRUD categories
    └── src/              # (same layered structure)
```

## Tech Stack
- **Runtime**: Node.js 20, TypeScript, ES Modules
- **Framework**: Express
- **Database**: PostgreSQL 16 (shared, Docker)
- **ORM**: TypeORM (synchronize: true for dev)
- **Auth**: JWT (24h expiry)
- **Validation**: Yup
- **Containerization**: Docker & Docker Compose
