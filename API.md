# TechStore API Documentation

## Overview
TechStore is a B2C e-commerce REST API built with Next.js API routes and PostgreSQL via Prisma ORM. Authentication uses httpOnly cookies to protect against XSS attacks.

## Base URLs
- Web API: `http://localhost:3001/api`
- Admin API: `http://localhost:3002/api`

## Authentication
This API uses httpOnly cookies for authentication. After a successful login, the server sets a secure cookie automatically. The browser sends this cookie with every subsequent request — no manual token handling required.

| Cookie Name | Used By |
|-------------|---------|
| `user_token` | Customer endpoints |
| `admin_token` | Admin endpoints |

---

## Customer API

### POST /api/auth/register
Creates a new customer account and sets authentication cookie.

**Authentication:** Not required

**Request Body:**
```json
{
  "name": "Your Name",
  "email": "your@email.com",
  "password": "YourPassword1!"
}
```

**Password Requirements:**
- Minimum 8 characters
- At least one number
- At least one symbol (!@#$%^&*)

**Response (200 OK):**
```json
{
  "user": {
    "id": 1,
    "name": "Your Name",
    "email": "your@email.com",
    "role": "user"
  }
}
```

**Error Responses:**
| Status | Error |
|--------|-------|
| 400 | All fields required |
| 400 | Password must be at least 8 characters |
| 400 | Password must contain at least one number |
| 400 | Password must contain at least one symbol |
| 409 | Email already registered |
| 500 | Server error |

---

### POST /api/auth/login
Authenticates an existing customer and sets authentication cookie.

**Authentication:** Not required

**Request Body:**
```json
{
  "email": "your@email.com",
  "password": "YourPassword1!"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "id": 1,
    "name": "Your Name",
    "email": "your@email.com",
    "role": "user"
  }
}
```

**Error Responses:**
| Status | Error |
|--------|-------|
| 400 | All fields required |
| 401 | Invalid email or password |
| 500 | Server error |

---

### GET /api/products
Returns all products. Available to everyone.

**Authentication:** Not required

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "MacBook Pro Stand",
    "description": "Aluminium laptop stand with ergonomic tilt.",
    "price": 49.99,
    "image": "https://...",
    "category": "Accessories",
    "stock": 12,
    "createdAt": "2026-05-30T06:06:28.135Z"
  }
]
```

**Error Responses:**
| Status | Error |
|--------|-------|
| 500 | Server error |

---

### GET /api/orders
Returns all orders for the currently logged in customer.

**Authentication:** Required (`user_token` cookie)

**Response (200 OK):**
```json
[
  {
    "id": "ORD-001",
    "date": "12 Apr 2026",
    "status": "Delivered",
    "total": 179.98,
    "items": [
      {
        "name": "MacBook Pro Stand",
        "quantity": 1,
        "price": 49.99
      }
    ]
  }
]
```

**Error Responses:**
| Status | Error |
|--------|-------|
| 401 | Unauthorized |
| 500 | Server error |

---

### POST /api/orders
Creates a new order after checkout. Decrements stock for each purchased item.

**Authentication:** Required (`user_token` cookie)

**Request Body:**
```json
{
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "price": 49.99
    }
  ]
}
```

**Response (200 OK):**
```json
{
  "id": "ORD-005",
  "total": 99.98,
  "status": "Processing"
}
```

**Error Responses:**
| Status | Error |
|--------|-------|
| 400 | Not enough stock for {product name} |
| 401 | Unauthorized |
| 500 | Server error |

---

## Admin API

### POST /api/auth
Authenticates the admin account and sets admin authentication cookie.

**Authentication:** Not required

**Request Body:**
```json
{
  "email": "admin@techstore.com",
  "password": "your_admin_password"
}
```

**Response (200 OK):**
```json
{
  "user": {
    "email": "admin@techstore.com",
    "name": "Admin",
    "role": "admin"
  }
}
```

**Error Responses:**
| Status | Error |
|--------|-------|
| 400 | All fields required |
| 401 | Invalid email or password |
| 500 | Server error |

---

### GET /api/products
Returns all products for admin management.

**Authentication:** Required (`admin_token` cookie)

**Response (200 OK):** Same format as customer products endpoint.

**Error Responses:**
| Status | Error |
|--------|-------|
| 401 | Unauthorized |
| 500 | Server error |

---

### POST /api/products
Creates a new product.

**Authentication:** Required (`admin_token` cookie)

**Request Body:**
```json
{
  "name": "Product Name",
  "description": "Product description",
  "price": "29.99",
  "category": "Accessories",
  "stock": "10",
  "image": "https://image-url.com/image.jpg"
}
```

**Response (200 OK):**
```json
{
  "id": 9,
  "name": "Product Name",
  "description": "Product description",
  "price": 29.99,
  "category": "Accessories",
  "stock": 10,
  "createdAt": "2026-05-30T06:06:28.135Z"
}
```

**Error Responses:**
| Status | Error |
|--------|-------|
| 400 | All fields required |
| 401 | Unauthorized |
| 500 | Server error |

---

### PUT /api/products/:id
Updates an existing product by ID.

**Authentication:** Required (`admin_token` cookie)

**URL Parameter:** `id` — the product ID to update

**Request Body:**
```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "price": "59.99",
  "category": "Accessories",
  "stock": "8",
  "image": "https://image-url.com/image.jpg"
}
```

**Response (200 OK):** Returns updated product object.

**Error Responses:**
| Status | Error |
|--------|-------|
| 401 | Unauthorized |
| 500 | Server error |

---

### DELETE /api/products/:id
Deletes a product by ID. Also removes associated order items.

**Authentication:** Required (`admin_token` cookie)

**URL Parameter:** `id` — the product ID to delete

**Response (200 OK):**
```json
{
  "success": true
}
```

**Error Responses:**
| Status | Error |
|--------|-------|
| 401 | Unauthorized |
| 500 | Server error |

---

### GET /api/orders
Returns all orders from all customers for admin review.

**Authentication:** Required (`admin_token` cookie)

**Response (200 OK):**
```json
[
  {
    "id": "ORD-001",
    "date": "12 Apr 2026",
    "customer": "Alex",
    "email": "user@example.com",
    "items": "MacBook Pro Stand, Mechanical Keyboard",
    "total": 179.98,
    "status": "Delivered"
  }
]
```

**Error Responses:**
| Status | Error |
|--------|-------|
| 401 | Unauthorized |
| 500 | Server error |

---

## Error Code Reference

| Code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Bad request — missing or invalid fields |
| 401 | Unauthorized — not logged in or wrong credentials |
| 409 | Conflict — resource already exists |
| 500 | Internal server error |

---

## Security

- Passwords are hashed using **bcrypt** before storage
- Authentication uses **httpOnly cookies** to prevent XSS attacks
- Admin and customer tokens use **separate cookie names** to prevent conflicts
- JWT tokens expire after **24 hours**
- Password policy enforces minimum length, numbers, and symbols