# MERN FSD Classroom Exercises

## Exercise 1 - Express User Management (`1-mern-usermanagementexercise`)

REST API using Express + MongoDB (Mongoose) with bcrypt password hashing.

### Setup
```bash
npm install
cp .env.example .env     # then edit MONGO_URI if needed
npm start
```

### Endpoints
| Method | URL | Description |
|--------|-----|-------------|
| GET | /health | Health check |
| POST | /api/users | Create user |
| GET | /api/users | Get all users |
| GET | /api/users/:id | Get one user |
| PATCH | /api/users/:id | Partial update |
| DELETE | /api/users/:id | Delete user |

### Rules
- name, email, password, age required; age >= 18; role is USER or ADMIN (default USER)
- Password: 8+ chars with uppercase, lowercase and a special character; stored hashed
- Passwords are never returned in responses
- Duplicate email -> 409; validation errors -> 400; invalid id -> 400; not found -> 404
