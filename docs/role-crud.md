# Role CRUD - Usage and Testing

This document describes how to use and test the Role CRUD module.

## Usage

The API is documented via Swagger UI.

1. **Start the application**:
   ```bash
   docker-compose up -d
   npm run start:dev
   ```

2. **Access Swagger UI**:
   Open [http://localhost:3000/api](http://localhost:3000/api) in your browser.

### Endpoints

- `POST /roles`: Create a new role.
  - Body: `{ "name": "PO", "description": "Product Owner" }`
- `GET /roles`: List all roles with standardized pagination.
  - Query Parameters (Optional):
    - `page`: Page number (default: 1)
    - `limit`: Items per page (default: 20)
    - `sortBy`: Field to sort by (default: `createdAt`)
    - `orderBy`: Sort direction (`asc` or `desc`, default: `desc`)
- `GET /roles/:id`: Get a specific role.
- `PATCH /roles/:id`: Update a role.
  - Body: `{ "description": "Updated Role" }`
- `DELETE /roles/:id`: Delete a role.

## Testing

### Manual Testing

You can use `curl` or Postman to interact with the API.

**Example: Create Role**
```bash
curl -X POST http://localhost:3000/roles \
  -H "Content-Type: application/json" \
  -d '{"name": "Developer", "description": "Writes code"}'
```

### Automated Testing

#### Unit Tests
Run unit tests for the service logic (mocks repository):
```bash
npm run test -- src/role/role.service.spec.ts
```

#### E2E Tests
Run end-to-end tests for the controller (uses Docker database):
> **Note**: Ensure Docker database is running on port 5433 (as configured in `.env`).

```bash
npm run test:e2e -- role
```
