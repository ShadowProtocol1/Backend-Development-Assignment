# Dynamic API Gateway Assignment

## Overview
This project demonstrates a simple, modular API Gateway using Node.js and Express. The gateway dynamically routes requests to multiple backend services based on a configuration file. It supports authentication, rate-limiting, and validation.

---

## Folder Structure
```
backend/
  service1/   # Runs on http://localhost:3000
  service2/   # Runs on http://localhost:3001
gateway/      # Runs on http://localhost:8080
```

---


## 1. Running the Backend Servers Individually

### Service 1 (Port 3000)
```
cd backend/service1
npm install
node index.js
```

### Service 2 (Port 3001)
```
cd backend/service2
npm install
node index.js
```

---

## 2. Running the Gateway Individually
```
cd gateway
npm install
node index.js
```

---

## 3. Running All Services at Once

You can start both backend servers and the gateway together using the provided script:

```
node run-all.js
```

This will launch Service 1, Service 2, and the Gateway in parallel, with color-coded output for each.
If any service or the gateway is missing its dependencies, they will be installed automatically before starting.

---

## 4. Example Gateway Configuration (`gateway/config.js`)
```js
module.exports = {
    routes: [
        {
            path: '/user',
            target: 'http://localhost:3000',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            rewrite: '/users'
        },
        {
            path: '/profile',
            target: 'http://localhost:3000',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            rewrite: '/profiles'
        },
        {
            path: '/tasks',
            target: 'http://localhost:3001',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            rewrite: '/tasks'
        },
        {
            path: '/projects',
            target: 'http://localhost:3001',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            rewrite: '/projects'
        }
    ]
};
```

---

## 5. Demonstration: Sending Requests Through the Gateway

### 1. Obtain a JWT Token
**Request:**
```
POST http://localhost:8080/login
Content-Type: application/json

{
  "username": "Alice"
}
```
**Response:**
```
{
  "token": "<JWT_TOKEN>"
}
```

### 2. Access Service Endpoints via Gateway

#### Example: Get Users
```
GET http://localhost:8080/user
Authorization: Bearer <JWT_TOKEN>
```
**Expected Response:**
```
{
  "users": [ ... ]
}
```

#### Example: Get Profiles
```
GET http://localhost:8080/profile
Authorization: Bearer <JWT_TOKEN>
```
**Expected Response:**
```
{
  "profiles": [ ... ]
}
```

#### Example: Get Tasks
```
GET http://localhost:8080/tasks
Authorization: Bearer <JWT_TOKEN>
```
**Expected Response:**
```
{
  "tasks": [ ... ]
}
```

#### Example: Get Projects
```
GET http://localhost:8080/projects
Authorization: Bearer <JWT_TOKEN>
```
**Expected Response:**
```
{
  "projects": [ ... ]
}
```

---

## 6. Notes
- All requests must include a valid JWT in the `Authorization` header.
- Rate limiting and validation are enforced at the gateway level.
- You can add or update routes in `gateway/config.js` without changing gateway code.

---

## 7. Troubleshooting
- Ensure all backend services are running on the correct ports.
- If you get a 404 or empty response, check the backend route and the `rewrite` field in the config.
- Restart the gateway after changing the config file.
