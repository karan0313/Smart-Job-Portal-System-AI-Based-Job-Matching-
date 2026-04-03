# Smart Job Portal — Backend

AI-powered job matching REST API built with **Spring Boot 3**, **Spring Security (JWT)**, and **MongoDB Atlas**.

---

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Framework   | Spring Boot 3.2                     |
| Security    | Spring Security + JWT (jjwt 0.11.5) |
| Database    | MongoDB Atlas (Spring Data MongoDB) |
| Build       | Maven                               |
| Java        | 17+                                 |
| Utilities   | Lombok, Bean Validation             |

---

## Project Structure

```
src/main/java/com/talentai/portal/
├── SmartJobPortalApplication.java   ← Entry point
├── config/
│   ├── SecurityConfig.java          ← JWT filter chain, role rules
│   └── CorsConfig.java              ← CORS for React frontend
├── model/
│   ├── User.java                    ← MongoDB document
│   ├── Job.java
│   ├── Application.java
│   ├── Role.java                    ← SEEKER | RECRUITER | ADMIN
│   └── ApplicationStatus.java      ← PENDING | SHORTLISTED | REJECTED | HIRED
├── repository/                      ← Spring Data MongoDB interfaces
├── dto/                             ← Request / Response POJOs
├── security/
│   ├── JwtUtil.java                 ← Token generation & validation
│   ├── JwtFilter.java               ← Per-request JWT extraction
│   └── UserDetailsServiceImpl.java  ← Loads user from MongoDB
├── service/
│   ├── AuthService.java
│   ├── UserService.java
│   ├── JobService.java
│   ├── ApplicationService.java
│   └── AIMatchingService.java       ← Core matching algorithm
├── controller/
│   ├── AuthController.java
│   ├── UserController.java
│   ├── JobController.java
│   ├── ApplicationController.java
│   └── AdminController.java
└── exception/
    └── GlobalExceptionHandler.java  ← Unified error responses
```

---

## Quick Start

### 1. Prerequisites
- Java 17+
- Maven 3.8+
- MongoDB Atlas account (free tier works fine)

### 2. Configure MongoDB & JWT

Edit `src/main/resources/application.properties`:

```properties
spring.data.mongodb.uri=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/talentai
jwt.secret=<your-base64-256bit-secret>
cors.allowed-origins=http://localhost:5173
```

### 3. Run

```bash
./mvnw spring-boot:run
# Server starts at http://localhost:8080
```

---

## API Reference

### Auth  (Public)
| Method | Endpoint              | Body                              |
|--------|-----------------------|-----------------------------------|
| POST   | `/api/auth/register`  | `{name, email, password, role}`   |
| POST   | `/api/auth/login`     | `{email, password}`               |

**Response:**
```json
{
  "token": "eyJhbGci...",
  "tokenType": "Bearer",
  "role": "SEEKER",
  "userId": "abc123",
  "name": "Alex Johnson",
  "email": "alex@example.com"
}
```

### Jobs
| Method | Endpoint            | Role      | Description                    |
|--------|---------------------|-----------|--------------------------------|
| GET    | `/api/jobs`         | Public    | All active jobs (with search)  |
| GET    | `/api/jobs/{id}`    | Public    | Single job                     |
| GET    | `/api/jobs/matches` | SEEKER    | AI-ranked job matches          |
| GET    | `/api/jobs/my`      | RECRUITER | My job postings                |
| POST   | `/api/jobs`         | RECRUITER | Create job                     |
| PUT    | `/api/jobs/{id}`    | RECRUITER | Update job                     |
| DELETE | `/api/jobs/{id}`    | RECRUITER | Soft-delete job                |

### Applications
| Method | Endpoint                          | Role      | Description                  |
|--------|-----------------------------------|-----------|------------------------------|
| POST   | `/api/applications`               | SEEKER    | Apply to a job               |
| GET    | `/api/applications/my`            | SEEKER    | My applications              |
| GET    | `/api/applications/job/{jobId}`   | RECRUITER | Applicants by AI score       |
| PATCH  | `/api/applications/{id}/status`   | RECRUITER | Update status                |

### Users
| Method | Endpoint        | Role | Description           |
|--------|-----------------|------|-----------------------|
| GET    | `/api/users/me` | Any  | Get my profile        |
| PUT    | `/api/users/me` | Any  | Update my profile     |
| GET    | `/api/users/{id}` | Any | Get user by ID      |

### Admin
| Method | Endpoint                          | Description              |
|--------|-----------------------------------|--------------------------|
| GET    | `/api/admin/analytics`            | Platform stats           |
| GET    | `/api/admin/users`                | All users                |
| PATCH  | `/api/admin/users/{id}/status`    | Suspend / activate       |
| DELETE | `/api/admin/users/{id}`           | Delete user              |
| GET    | `/api/admin/jobs`                 | All jobs                 |
| DELETE | `/api/admin/jobs/{id}`            | Remove fake/spam job     |
| GET    | `/api/admin/applications`         | All applications         |

---

## Authentication

All protected endpoints require:
```
Authorization: Bearer <token>
```

---

## AI Matching Algorithm

Located in `AIMatchingService.java`. Uses a **weighted composite score**:

| Component          | Weight | Method                     |
|--------------------|--------|----------------------------|
| Skill overlap      | 60%    | Jaccard similarity         |
| Experience fit     | 25%    | Year extraction + banding  |
| Keyword similarity | 15%    | Bio vs job description     |

Score range: **0–100**. Jobs below 30 are filtered out of match results.

---

## Connect to React Frontend

In your React project (`src/services/api.js`):

```js
import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:8080/api" });

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default api;
```

---

## Deployment

| Service   | Platform                  |
|-----------|---------------------------|
| Backend   | Render / Railway          |
| Database  | MongoDB Atlas (free tier) |
| Frontend  | Vercel / Netlify          |

Set environment variables on your hosting platform instead of editing `application.properties` directly.
