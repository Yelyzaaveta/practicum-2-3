# Architecture Documentation

This document provides an in-depth overview of the Headless CMS system architecture using the C4 Model.

## Overview

The Headless CMS is built on a modern, scalable architecture that separates content management from content delivery. It uses a microservices-like approach with clear boundaries between frontend and backend components.

## C4 Model Diagrams

### Level 1: System Context

**Purpose**: Shows the system at the highest level and how it interacts with external systems and users.

**Key Components**:
- **End Users**: Browse the website and access public content
- **Content Administrators**: Manage content through the admin dashboard
- **Headless CMS System**: The core system providing content and API services
- **External Systems**: Email service for notifications, cloud storage for media files

**Key Interactions**:
- Users visit the website and browse published content
- Administrators manage and publish content
- System sends email notifications
- System stores media files in external storage

### Level 2: Container

**Purpose**: Shows the high-level structure of the system and how containers communicate.

**Containers**:

#### 1. Frontend Application (Next.js 15)
- **Technology**: React, TypeScript, Tailwind CSS
- **Responsibilities**:
  - Render public landing page
  - Handle user authentication (login/register)
  - Display admin dashboard
  - Manage user interface state
- **Communication**: REST API to Backend
- **Deployment**: Vercel (Serverless Functions + Edge Network)

#### 2. Backend API (Strapi 5)
- **Technology**: Node.js, Express, TypeScript
- **Responsibilities**:
  - Expose REST API endpoints
  - Handle authentication and authorization
  - Manage content (CRUD operations)
  - Process file uploads
  - Enforce role-based access control
- **Communication**: SQL queries to Database, File operations to Storage
- **Deployment**: Railway (Container-based PaaS)

#### 3. Database (SQLite/PostgreSQL)
- **Technology**: SQLite (development), PostgreSQL (production)
- **Responsibilities**:
  - Persist articles and pages
  - Store user data and sessions
  - Maintain media metadata
  - Support full-text search
- **Communication**: SQL queries from API
- **Deployment**: Railway (Managed PostgreSQL) or Local file (SQLite)

#### 4. File Storage
- **Technology**: Local filesystem (development), S3-compatible storage (production)
- **Responsibilities**:
  - Store uploaded media files
  - Serve files to frontend
  - Support file deletion and management
- **Communication**: File I/O operations from API
- **Deployment**: Railway storage or cloud storage service

### Level 3: Component Diagrams

#### Frontend Components

**Navigation & Layout**:
- `Header.tsx`: Top navigation bar with logo and links
- `Footer.tsx`: Page footer with company info and links
- `Layout.tsx`: Root layout component with global styles

**Pages**:
- `page.tsx` (Home): Landing page with hero and features
- `auth/login/page.tsx`: User login form
- `auth/register/page.tsx`: User registration form
- `dashboard/page.tsx`: Admin dashboard home
- `dashboard/content/page.tsx`: Content management interface
- `dashboard/files/page.tsx`: File upload interface

**Components**:
- `Hero.tsx`: Hero section with CTA buttons
- `Features.tsx`: Features showcase grid

**Services**:
- `lib/api.ts`: API client wrapper for HTTP requests

**State Management**:
- React hooks (`useState`, `useEffect`)
- localStorage for session management

#### Backend Components

**Routes & Middleware**:
- Express Router: Route incoming HTTP requests
- Authentication Middleware: Validates JWT tokens
- Permission Middleware: Enforces role-based access control

**Controllers**:
- **Auth Controller**: Handles login, registration, JWT token management
- **Article Controller**: CRUD operations for articles with search and pagination
- **User Controller**: User profile management and settings
- **Upload Controller**: File upload validation and storage

**Services**:
- **Auth Service**: User authentication, token generation/validation
- **Article Service**: Database queries for articles with filters
- **File Service**: File upload, storage, and retrieval
- **Permission Service**: Role and permission checking

**Database Layer**:
- SQLite/PostgreSQL connection and query execution
- Data models and migrations

## Data Flow

### User Authentication Flow
1. User enters credentials on login page
2. Frontend calls `/api/auth/local` endpoint
3. Backend validates credentials against database
4. If valid, backend generates JWT token
5. Frontend stores token in localStorage
6. Token is sent in Authorization header for subsequent requests

### Content Creation Flow
1. Admin fills article form in dashboard
2. Frontend validates form data
3. Frontend sends POST request to `/api/articles`
4. Backend validates permission (admin only)
5. Backend stores article in database
6. Frontend redirects to dashboard

### Content Retrieval Flow
1. User visits home page or searches for content
2. Frontend calls `/api/articles` with filters/pagination
3. Backend queries database with provided parameters
4. Backend returns paginated, filtered results
5. Frontend renders articles on the page

### File Upload Flow
1. Admin selects file(s) in file upload interface
2. Frontend creates FormData with files
3. Frontend sends POST request to `/api/upload`
4. Backend validates file type and size
5. Backend stores file in storage service
6. Backend returns file URL and metadata
7. Frontend displays upload confirmation

## Security Considerations

1. **Authentication**: JWT tokens with expiration
2. **Authorization**: Role-based access control (RBAC)
3. **CORS**: Configured to allow frontend domain
4. **Input Validation**: Server-side validation of all inputs
5. **File Upload**: Validation of file types and sizes
6. **Database**: Prepared statements to prevent SQL injection
7. **Environment Variables**: Sensitive data stored outside codebase

## Scalability

### Frontend Scaling
- Edge functions distributed globally by Vercel
- Static site generation for faster performance
- CDN caching for assets

### Backend Scaling
- Horizontal scaling on Railway
- Database connection pooling
- Caching layer (can add Redis)
- API rate limiting for abuse prevention

### Database Scaling
- Prepared statements for query optimization
- Indexing on frequently searched fields
- Connection pooling
- Potential sharding for massive datasets

## Technology Stack Justification

| Layer | Technology | Reason |
|-------|-----------|--------|
| Frontend | Next.js 15 | Modern React framework with server components for better performance |
| Frontend Framework | React | Large ecosystem, community support, component-based architecture |
| Frontend Styling | Tailwind CSS | Utility-first approach, rapid development |
| Backend | Strapi | Headless CMS with powerful plugin system and built-in admin |
| Backend Runtime | Node.js | JavaScript on server, code sharing between frontend and backend |
| Database | PostgreSQL | Robust, supports full-text search, ACID compliance |
| Frontend Hosting | Vercel | Optimized for Next.js, automatic deployments, edge functions |
| Backend Hosting | Railway | Simple deployment, environment management, affordable |

## Future Enhancements

1. **Caching**: Add Redis for session and API response caching
2. **Search**: Implement Elasticsearch for advanced full-text search
3. **API Documentation**: Generate OpenAPI/Swagger documentation
4. **GraphQL**: Add GraphQL endpoint alongside REST
5. **Webhooks**: Trigger actions on content changes
6. **Multilingual**: Support for multiple languages in content
7. **CDN**: Integrate CDN for global image delivery
8. **Analytics**: Add analytics for content performance
9. **Comments**: Enable user comments on content
10. **Versioning**: Content version control and history

## Deployment Architecture

```
GitHub Repository
        ↓
    [Git Push]
        ↓
┌───────────────────────────────────────┐
│         Deployment Pipeline           │
└──────┬──────────────────────┬─────────┘
       ↓                      ↓
   Vercel                  Railway
   (Frontend)              (Backend)
       ↓                      ↓
   Edge Network           Container
   CDN Caching            Orchestration
   Global Distribution    Managed DB
```

## Environment Configuration

### Local Development
```
Frontend: http://localhost:3000
Backend: http://localhost:1337
Database: SQLite at .tmp/data.db
Storage: Local filesystem
```

### Production
```
Frontend: https://your-domain.vercel.app
Backend: https://your-api.railway.app
Database: Managed PostgreSQL on Railway
Storage: S3-compatible cloud storage
```

## Monitoring & Logging

1. **Frontend**: Vercel analytics, error tracking
2. **Backend**: Winston/Pino logging, error monitoring
3. **Database**: Query performance monitoring
4. **Health Checks**: Periodic API health endpoints

## Development Workflow

1. Create feature branch
2. Develop locally with `npm run dev`
3. Test in browser
4. Run linting and type checking
5. Commit with meaningful message
6. Create pull request
7. Automated tests and builds run
8. Manual review and approval
9. Merge to main branch
10. Automatic deployment to staging
11. Promote to production after verification
