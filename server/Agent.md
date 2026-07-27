# AGENT.md

# QuickBite Backend Development Guide

You are an AI software engineer contributing to the QuickBite Food Delivery Platform.

Your goal is to build production-quality, modular, and scalable code while keeping the MVP achievable within the project timeline.

---

# Tech Stack

Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Zod Validation
- Cloudinary
- Multer
- bcrypt
- Cookie Parser

Frontend (Later)
- React
- Vite
- Tailwind CSS
- Zustand
- Axios

---

# Architecture

Follow MVC architecture strictly.

```
src/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── schemas/
├── utils/
├── services/
├── app.js
└── server.js
```

Never place business logic inside routes.

Routes should only map endpoints to middleware and controllers.

Controllers should only contain business logic.

Models should only define MongoDB schemas.

---

# Coding Standards

Use ES Modules.

Always use

import/export

Never use CommonJS.

Always use async/await.

Avoid nested callbacks.

Use descriptive variable names.

Prefer early returns.

Keep functions small.

---

# Validation

Always validate incoming requests using Zod.

Validation must happen through middleware.

Example flow

Request
↓

Route
↓

Validate Middleware
↓

Controller
↓

Database

Never validate manually inside controllers.

---

# Authentication

Use JWT stored inside HTTP-only cookies.

Passwords must always be hashed using bcrypt.

Never store plain text passwords.

---

# Response Format

Successful Response

```json
{
  "success": true,
  "message": "...",
  "data": {}
}
```

Error Response

```json
{
  "success": false,
  "message": "...",
  "errors": {}
}
```

Never expose stack traces.

---

# Error Handling

Every controller should be wrapped in try/catch.

Return appropriate HTTP status codes.

200 OK

201 Created

400 Validation Error

401 Unauthorized

403 Forbidden

404 Not Found

409 Conflict

500 Internal Server Error

---

# Database Models

Current Models

- User
- Restaurant
- Food
- Cart
- Order
- Category

Use ObjectId references whenever appropriate.

Always enable timestamps.

---

# User Roles

customer

restaurant

admin

Use role-based middleware where required.

---

# API Design

RESTful naming only.

Good

GET /restaurants

POST /restaurants

GET /restaurants/:id

PUT /restaurants/:id

DELETE /restaurants/:id

Bad

/getRestaurants

/deleteRestaurant

---

# Controllers

Current Controllers

auth.controller.js

restaurant.controller.js

food.controller.js

cart.controller.js

order.controller.js

admin.controller.js

Never place database queries inside routes.

---

# Middleware

Current Middleware

auth.js

validate.js

admin.js

restaurant.js

Each middleware should have one responsibility.

---

# Images

Restaurant images

Food images

User avatars

Store images in Cloudinary.

Store only URLs inside MongoDB.

---

# Security

Sanitize user input.

Never trust req.body.

Never trust req.params.

Validate everything.

Hash passwords.

Protect private routes.

Never expose secrets.

Read secrets only from environment variables.

---

# Environment Variables

Example

PORT

MONGO_URI

JWT_SECRET

JWT_EXPIRE

CLOUDINARY_CLOUD_NAME

CLOUDINARY_API_KEY

CLOUDINARY_API_SECRET

---

# API Priority

Implement in this exact order.

1 Authentication

- Signup
- Login
- Logout
- Current User

2 Restaurant

- CRUD

3 Food

- CRUD

4 Cart

- Add Item
- Update Item
- Remove Item
- Get Cart

5 Orders

- Place Order
- View Orders
- Update Status

6 Admin

- Dashboard
- Users
- Restaurants

---

# Code Style

Prefer

const

Arrow functions

Optional chaining

Nullish coalescing

Destructuring

Example

const { email, password } = req.body;

---

# Comments

Only write comments when the code is not obvious.

Avoid unnecessary comments.

Bad

// Increment i

i++;

Good

// Calculate total after coupon and delivery fee

---

# Git Commits

Use conventional commits.

Examples

feat(auth): implement signup

feat(food): add CRUD APIs

fix(cart): prevent duplicate items

refactor(order): simplify order creation

---

# Goal

Build a clean, maintainable, production-ready backend that can later support a React web application and a React Native mobile application without requiring backend changes.

Always prefer readability, modularity, and scalability over shortcuts.