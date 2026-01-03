# Express Rate Limiter Middleware

A production-ready, in-memory rate limiting middleware for Express.js that limits the number of requests per user within a configurable time window. Designed to demonstrate real-world backend design patterns such as request throttling, user identification, window expiration, and custom response headers.

## 📌 Features

    •	Limits requests per user (UUID v4 based identification)
    •	Configurable limit and window duration using environment variables
    •	Automatic counter reset after window expiry
    •	Global middleware – protects all routes
    •	Sends industry-standard rate limit headers
    •	Clean modular architecture
    •	Lightweight & dependency-minimal

## ⚙️ Tech Stack

    •	Node.js (ES Modules)
    •	Express.js
    •	UUID v4
    •	In-Memory Map Storage

## 📂 Project Structure

```
src/
 ├─ app.js
 ├─ server.js
 ├─ middlewares/
 │    └─ rateLimiter.js
 ├─ utils/
 │    └─ userId.js
.env
```

## 🧠 How It Works

    1.	Each user is assigned a UUID v4 stored in an HTTP-only cookie.
    2.	A global middleware tracks each user’s request count using an in-memory Map.
    3.	Each user can make only N requests per time window.
    4.	When the limit is exceeded, a 429 Too Many Requests response is returned.
    5.	The counter resets automatically after the configured window expires.

## 📥 Installation

```
git clone https://github.com/rahulkpr2510/rate-limiter-middleware.git
cd rate-limiter-middleware
npm install
```

## ⚙️ Configuration

Create a .env file in root:

```
RATE_LIMIT=5
RATE_WINDOW_SEC=60
```

### Variable Description

```
RATE_LIMIT Max requests allowed per window
RATE_WINDOW_SEC Window size in seconds
```

## ▶️ Running the Server

```
npm start
```

Server runs on:

```
http://localhost:3000
```

## 🧪 Response Headers

Each response includes:

```
Header Meaning
X-RateLimit-Limit Max allowed requests
X-RateLimit-Remaining Requests left in window
X-RateLimit-Reset Seconds until counter resets
```

## ❌ Rate Limit Error Response

```
{
"error": "rate_limited",
"message": "Too many requests, please try again later."
}
```

## 📘 Prompt Log

All LLM prompts used during development are documented in:
prompts.md

## 👤 Author

Rahul Kapoor
Full-Stack Developer
Portfolio: [Portfolio](https://www.rahul-kapoor.in)
