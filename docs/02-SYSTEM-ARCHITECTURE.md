# System Architecture - UCU Innovators Hub

## Overview

The UCU Innovators Hub follows a modern **three-tier architecture** pattern with clear separation of concerns:

1. **Presentation Layer** (Frontend - React)
2. **Application Layer** (Backend - Node.js/Express)
3. **Data Layer** (Database - PostgreSQL/MySQL/MongoDB)

## High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT TIER                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Desktop    │  │    Tablet    │  │    Mobile    │         │
│  │   Browser    │  │   Browser    │  │   Browser    │         │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘         │
│         │                  │                  │                 │
│         └──────────────────┼──────────────────┘                │
│                            │                                    │
└────────────────────────────┼────────────────────────────────────┘
                             │ HTTPS/REST API
                             │
┌────────────────────────────┼────────────────────────────────────┐
│                            │  PRESENTATION LAYER                 │
│                   ┌────────▼────────┐                           │
│                   │   React SPA     │                           │
│                   │   (Vite Build)  │                           │
│                   └────────┬────────┘                           │
│                            │                                    │
│   Components:              │                                    │
│   ├─ Auth (Login/Register) │                                    │
│   ├─ Dashboard             │                                    │
│   ├─ Project Management    │                                    │
│   ├─ Public Gallery        │                                    │
│   ├─ Analytics             │                                    │
│   └─ User Management       │                                    │
│                            │                                    │
└────────────────────────────┼────────────────────────────────────┘
                             │ Axios HTTP Client
                             │
┌────────────────────────────┼────────────────────────────────────┐
│                            │  APPLICATION LAYER                  │
│                   ┌────────▼────────┐                           │
│                   │  Express Server │                           │
│                   │  (Node.js)      │                           │
│                   └────────┬────────┘                           │
│                            │                                    │
│   ┌────────────────────────┼────────────────────────┐          │
│   │        Middleware Layer│                        │          │
│   │  ┌─────────────────────▼─────────────────────┐ │          │
│   │  │ CORS │ JWT Auth │ Validation │ Error Hdlr │ │          │
│   │  └─────────────────────┬─────────────────────┘ │          │
│   └────────────────────────┼───────────────────────┘          │
│                            │                                    │
│   ┌────────────────────────┼────────────────────────┐          │
│   │        API Routes      │                        │          │
│   │  ┌────────┐  ┌────────▼───────┐  ┌──────────┐ │          │
│   │  │  Auth  │  │    Projects     │  │  Users   │ │          │
│   │  │ Routes │  │     Routes      │  │  Routes  │ │          │
│   │  └───┬────┘  └────────┬────────┘  └────┬─────┘ │          │
│   └──────┼────────────────┼─────────────────┼───────┘          │
│          │                │                 │                  │
│   ┌──────┼────────────────┼─────────────────┼───────┐          │
│   │      │  Controllers   │                 │       │          │
│   │  ┌───▼────┐  ┌───────▼──────┐  ┌───────▼────┐ │          │
│   │  │  Auth  │  │   Projects    │  │   Users    │ │          │
│   │  │  Ctrl  │  │     Ctrl      │  │    Ctrl    │ │          │
│   │  └───┬────┘  └───────┬───────┘  └───────┬────┘ │          │
│   └──────┼────────────────┼──────────────────┼───────┘          │
│          │                │                  │                  │
│   ┌──────┼────────────────┼──────────────────┼───────┐          │
│   │      │    Services    │                  │       │          │
│   │  ┌───▼────┐  ┌───────▼──────┐  ┌────────▼───┐  │          │
│   │  │  Auth  │  │   Projects    │  │   Users    │  │          │
│   │  │ Service│  │    Service    │  │  Service   │  │          │
│   │  └───┬────┘  └───────┬───────┘  └────────┬───┘  │          │
│   └──────┼────────────────┼───────────────────┼───────┘          │
│          │                │                   │                  │
└──────────┼────────────────┼───────────────────┼───────────────┘
           │                │                   │
┌──────────┼────────────────┼───────────────────┼───────────────┐
│          │    DATA LAYER  │                   │               │
│   ┌──────▼────────────────▼───────────────────▼────────┐      │
│   │              Database (PostgreSQL/MySQL)            │      │
│   │                                                     │      │
│   │  Tables:                                            │      │
│   │  ├─ users (authentication & profiles)               │      │
│   │  ├─ projects (project details & metadata)           │      │
│   │  ├─ comments (feedback & discussions)               │      │
│   │  ├─ categories (project classifications)            │      │
│   │  ├─ faculties (university faculties)                │      │
│   │  ├─ technologies (tech stack tags)                  │      │
│   │  └─ project_technologies (many-to-many)             │      │
│   │                                                     │      │
│   └─────────────────────────────────────────────────────┘      │
│                                                                │
│   ┌─────────────────────────────────────────────────────┐      │
│   │           File Storage (Local/Cloud)                 │      │
│   │  - Project PDF documents                             │      │
│   │  - User profile images                               │      │
│   └─────────────────────────────────────────────────────┘      │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## Component Architecture

### 1. Frontend Architecture (React)

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/          # Shared components
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── Navbar.jsx
│   │   ├── auth/            # Authentication components
│   │   │   ├── LoginForm.jsx
│   │   │   └── RegisterForm.jsx
│   │   ├── projects/        # Project-related components
│   │   │   ├── ProjectCard.jsx
│   │   │   ├── ProjectForm.jsx
│   │   │   ├── ProjectList.jsx
│   │   │   └── ProjectDetail.jsx
│   │   ├── dashboard/       # Dashboard components
│   │   │   ├── StatsCard.jsx
│   │   │   ├── AnalyticsChart.jsx
│   │   │   └── RecentActivity.jsx
│   │   └── admin/           # Admin components
│   │       ├── UserManagement.jsx
│   │       └── ApprovalQueue.jsx
│   │
│   ├── pages/               # Page components (routes)
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── SubmitProject.jsx
│   │   ├── AdminPanel.jsx
│   │   └── PublicGallery.jsx
│   │
│   ├── services/            # API service layer
│   │   ├── api.js           # Axios configuration
│   │   ├── authService.js   # Authentication API calls
│   │   ├── projectService.js # Project API calls
│   │   └── userService.js   # User API calls
│   │
│   ├── context/             # React Context for state
│   │   ├── AuthContext.jsx  # Authentication state
│   │   └── ThemeContext.jsx # UI theme state
│   │
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.js
│   │   ├── useProjects.js
│   │   └── useDebounce.js
│   │
│   ├── utils/               # Utility functions
│   │   ├── validators.js    # Input validation
│   │   ├── formatters.js    # Data formatting
│   │   └── constants.js     # App constants
│   │
│   ├── App.jsx              # Root component
│   └── main.jsx             # Entry point
```

### 2. Backend Architecture (Node.js/Express)

```
backend/
├── src/
│   ├── config/              # Configuration files
│   │   ├── database.js      # DB connection config
│   │   ├── jwt.js           # JWT configuration
│   │   └── multer.js        # File upload config
│   │
│   ├── models/              # Database models (ORM)
│   │   ├── User.js
│   │   ├── Project.js
│   │   ├── Comment.js
│   │   ├── Category.js
│   │   ├── Faculty.js
│   │   └── Technology.js
│   │
│   ├── controllers/         # Request handlers
│   │   ├── authController.js
│   │   ├── projectController.js
│   │   ├── userController.js
│   │   ├── commentController.js
│   │   └── analyticsController.js
│   │
│   ├── services/            # Business logic layer
│   │   ├── authService.js
│   │   ├── projectService.js
│   │   ├── userService.js
│   │   └── emailService.js  # (Future: notifications)
│   │
│   ├── middleware/          # Express middleware
│   │   ├── auth.js          # JWT verification
│   │   ├── roleCheck.js     # Authorization
│   │   ├── validate.js      # Input validation
│   │   ├── errorHandler.js  # Error handling
│   │   └── upload.js        # File upload
│   │
│   ├── routes/              # API route definitions
│   │   ├── auth.routes.js
│   │   ├── project.routes.js
│   │   ├── user.routes.js
│   │   ├── comment.routes.js
│   │   └── analytics.routes.js
│   │
│   ├── validators/          # Input validation schemas
│   │   ├── authValidator.js
│   │   ├── projectValidator.js
│   │   └── userValidator.js
│   │
│   ├── utils/               # Utility functions
│   │   ├── logger.js
│   │   ├── hashPassword.js
│   │   └── generateToken.js
│   │
│   └── app.js               # Express app setup
│
├── uploads/                 # Uploaded files directory
├── .env                     # Environment variables
└── server.js                # Server entry point
```

## Data Flow

### Authentication Flow

```
1. User Login Request
   Client → POST /api/auth/login → Express Server

2. Validation & Authentication
   Controller → Service → Database (verify credentials)

3. JWT Generation
   Service → Generate JWT with user payload

4. Response
   Server → Client (JWT token + user data)

5. Subsequent Requests
   Client → Include JWT in Authorization header
   Middleware → Verify JWT → Allow/Deny access
```

### Project Submission Flow

```
1. Student submits project
   Client → POST /api/projects → Express Server
   (with multipart/form-data for file upload)

2. Authentication Check
   JWT Middleware → Verify user is authenticated

3. Authorization Check
   Role Middleware → Verify user has "student" role

4. Validation
   Validation Middleware → Check all required fields

5. File Upload
   Multer Middleware → Save PDF to uploads directory

6. Database Insert
   Controller → Service → Insert project with status="pending"

7. Response
   Server → Client (success message + project data)
```

### Project Approval Flow

```
1. Supervisor reviews project
   Client → GET /api/projects/pending → Server

2. Supervisor approves/rejects
   Client → PATCH /api/projects/:id/status → Server

3. Authorization Check
   Middleware → Verify user is "supervisor" or "admin"

4. Update Database
   Controller → Service → Update project status

5. Notify Student (Future)
   Service → Email notification (future enhancement)

6. Response
   Server → Client (updated project data)
```

## Security Architecture

### Authentication & Authorization

```
┌─────────────────────────────────────────────────────┐
│              Security Layers                        │
│                                                     │
│  1. HTTPS/TLS                                       │
│     └─ All communication encrypted                  │
│                                                     │
│  2. CORS Policy                                     │
│     └─ Restrict cross-origin requests               │
│                                                     │
│  3. JWT Authentication                              │
│     ├─ Stateless token-based auth                   │
│     ├─ Tokens expire after 24 hours                 │
│     └─ Refresh token mechanism                      │
│                                                     │
│  4. Role-Based Access Control (RBAC)                │
│     ├─ student: Submit & manage own projects        │
│     ├─ supervisor: Review & approve projects        │
│     └─ admin: Full system access                    │
│                                                     │
│  5. Input Validation                                │
│     ├─ Client-side validation (UX)                  │
│     └─ Server-side validation (Security)            │
│                                                     │
│  6. Password Security                               │
│     ├─ Bcrypt hashing (salt rounds: 10)             │
│     └─ Minimum password requirements                │
│                                                     │
│  7. SQL Injection Prevention                        │
│     └─ Parameterized queries via ORM                │
│                                                     │
│  8. File Upload Security                            │
│     ├─ File type validation (PDF only)              │
│     ├─ File size limits (10MB max)                  │
│     └─ Sanitized file names                         │
│                                                     │
└─────────────────────────────────────────────────────┘
```

## API Architecture

### RESTful API Endpoints Structure

```
Authentication Endpoints:
POST   /api/auth/register         # Register new user
POST   /api/auth/login            # User login
POST   /api/auth/logout           # User logout
GET    /api/auth/me               # Get current user

Project Endpoints:
GET    /api/projects              # List all projects (public)
GET    /api/projects/:id          # Get project details
POST   /api/projects              # Submit new project [Student]
PATCH  /api/projects/:id          # Update project [Student/Owner]
DELETE /api/projects/:id          # Delete project [Admin]
GET    /api/projects/pending      # Get pending projects [Supervisor]
PATCH  /api/projects/:id/status   # Approve/Reject [Supervisor/Admin]

User Endpoints:
GET    /api/users                 # List users [Admin]
GET    /api/users/:id             # Get user profile
PATCH  /api/users/:id             # Update user [Owner/Admin]
DELETE /api/users/:id             # Delete user [Admin]

Comment Endpoints:
GET    /api/projects/:id/comments # Get project comments
POST   /api/projects/:id/comments # Add comment [Authenticated]
DELETE /api/comments/:id          # Delete comment [Owner/Admin]

Analytics Endpoints:
GET    /api/analytics/overview    # Dashboard stats [Admin]
GET    /api/analytics/faculties   # Projects by faculty [Admin]
GET    /api/analytics/technologies # Trending technologies [Admin]
GET    /api/analytics/top-innovators # Most active students [Admin]

Category/Faculty Endpoints:
GET    /api/categories            # List all categories
GET    /api/faculties             # List all faculties
GET    /api/technologies          # List all technologies
```

## Technology Stack Justification

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Frontend** | React | Component-based, large ecosystem, team familiarity |
| **Build Tool** | Vite | Fast HMR, modern build tool, optimized for React |
| **State Management** | Context API | Simple, built-in, sufficient for MVP scope |
| **HTTP Client** | Axios | Promise-based, interceptors for auth, error handling |
| **UI Icons** | Lucide React | Modern, lightweight, consistent design |
| **Charts** | Recharts | React-native, composable, responsive charts |
| **Routing** | React Router | Standard for React SPAs, declarative routing |
| **Backend** | Node.js + Express | JavaScript full-stack, non-blocking I/O, large ecosystem |
| **Database** | PostgreSQL | ACID compliant, relational data model, robust |
| **ORM** | Sequelize | Promise-based, migration support, SQL & NoSQL |
| **Authentication** | JWT | Stateless, scalable, mobile-friendly |
| **Password Hashing** | Bcrypt | Industry standard, salt + hash, secure |
| **Validation** | Joi/Yup | Schema-based validation, declarative |
| **File Upload** | Multer | Simple, efficient, multipart/form-data support |

## Deployment Architecture (Future)

```
┌───────────────────────────────────────────────────┐
│              Production Environment               │
│                                                   │
│  ┌─────────────────────────────────────────────┐ │
│  │  Frontend (Static Files)                    │ │
│  │  Hosted on: Vercel/Netlify                  │ │
│  │  CDN: Global edge network                   │ │
│  └─────────────────────────────────────────────┘ │
│                       │                           │
│                       │ HTTPS API Calls           │
│                       ▼                           │
│  ┌─────────────────────────────────────────────┐ │
│  │  Backend (Node.js API)                      │ │
│  │  Hosted on: Heroku/Railway/DigitalOcean     │ │
│  │  Load Balancer: Nginx (if scaled)           │ │
│  └─────────────────────────────────────────────┘ │
│                       │                           │
│                       │ Connection Pool           │
│                       ▼                           │
│  ┌─────────────────────────────────────────────┐ │
│  │  Database (PostgreSQL)                      │ │
│  │  Hosted on: Supabase/Heroku Postgres        │ │
│  │  Backups: Daily automated                   │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  ┌─────────────────────────────────────────────┐ │
│  │  File Storage                               │ │
│  │  Service: AWS S3 / Cloudinary               │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
└───────────────────────────────────────────────────┘
```

## Scalability Considerations

1. **Horizontal Scaling**
   - Stateless API design allows multiple server instances
   - Load balancing with Nginx or cloud provider

2. **Database Optimization**
   - Indexing on frequently queried fields
   - Connection pooling
   - Query optimization

3. **Caching Strategy** (Future)
   - Redis for session storage
   - Cache frequently accessed public data

4. **CDN for Static Assets**
   - Serve frontend from edge locations
   - Reduce server load

## Monitoring & Maintenance

1. **Logging**
   - Winston/Morgan for request logging
   - Error tracking with stack traces

2. **Health Checks**
   - /health endpoint for server status
   - Database connection monitoring

3. **Performance Monitoring**
   - Response time tracking
   - Database query performance

4. **Security Audits**
   - Regular dependency updates
   - OWASP compliance checks
