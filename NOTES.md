# Microservice Architecture
API Gateway
    - Receives all incoming requests
    - Routes requests to appropriate microservices
    - Handles authentication and authorization
    - Handles load balancing

Services
    - They can be scaled independently
    - Each service can have its own technology stack
    - Each service can have its own database


# Restful API Design 
    - Principles
        - no verbs in the path
            - anti-pattern: /api/v1/todos/create
            - instead, just do: POST /api/v1/todos
        - use versioning
            - /api/v1/endpoint, /api/v2/endpoint
            - that way, we can deploy new versions without breaking existing clients, still providing support for old clients
        - nouns in path should be plural
            - examples: /api/v1/todos, /api/v1/users
        - use HTTP methods to indicate action
            - GET /api/v1/todos
            - POST /api/v1/todos
            - PUT /api/v1/todos/:id
    - The rest endpoints that we used in this project
        - POST /api/v1/auth/login
        - POST /api/v1/auth/register
        - GET /api/v1/todos
        - GET /api/v1/todos/:id
        - POST /api/v1/todos
        - PUT /api/v1/todos/:id
        - DELETE /api/v1/todos/:id
        .......


# Layered Architecture inside each service

## Controller layer
Handles HTTP requests and responses
Validates input data 
    - (making sure it's valid data types & required fields are present)
    - (using Yup / express-validator / Joi / zod for validation)
Invokes service layer methods

## Service layer
Business logic
Invokes repository layer methods to retrieve or modify data

## Repository layer
Database access
    - Using ORM to define database schema, access database without having to write raw SQL queries
    - Example ORMs: TypeORM, Sequelize, Prisma, Drizzle
Data mapping