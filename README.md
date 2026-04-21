# Headless CMS with Next.js & Strapi

A modern, scalable Headless CMS application built with Next.js 15, Strapi 5, and deployed on Railway & Vercel.

## Project Overview

This project is a practical implementation of a Headless CMS architecture featuring:

- **Public Landing Page**: Hero section, features showcase, navigation, and footer
- **User Authentication**: Secure login and registration system
- **Protected Dashboard**: Content management interface with role-based access control
- **Content Management**: Full CRUD operations for articles and pages
- **Search & Pagination**: Advanced filtering and pagination for content discovery
- **File Upload**: Support for media asset uploads to the backend

## Architecture

The application follows a modern serverless architecture with clear separation between frontend and backend:

```
┌─────────────────────────────────────┐
│   Frontend (Next.js 15 + React)    │
│   - Server Components              │
│   - Client Components              │
│   - Pages & Routing                │
│   Deployment: Vercel               │
└────────────────────┬────────────────┘
                     │ REST API
                     ↓
┌─────────────────────────────────────┐
│   Backend (Strapi 5)                │
│   - Content Management             │
│   - User Authentication            │
│   - File Upload                    │
│   - Role-Based Access Control      │
│   Deployment: Railway              │
└─────────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────┐
│   Database (SQLite/PostgreSQL)      │
│   - Articles & Pages               │
│   - Users & Sessions               │
│   - Media Assets                   │
└─────────────────────────────────────┘
```

## Project Structure

### Frontend (`/frontend`)

```
frontend/
├── app/
│   ├── components/       # Reusable React components
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   └── Footer.tsx
│   ├── auth/            # Authentication pages
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/       # Protected pages
│   │   ├── content/     # Content management
│   │   ├── files/       # File upload
│   │   └── profile/
│   ├── lib/            # Utility functions
│   │   └── api.ts      # API client
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── package.json        # Dependencies
└── .env.local         # Environment variables
```

### Backend (`/backend`)

```
backend/
├── src/
│   ├── api/            # API endpoints
│   │   └── article/    # Article content type
│   ├── plugins/        # Strapi plugins
│   └── admin/          # Admin panel config
├── package.json        # Dependencies
└── .env               # Environment variables
```

## Getting Started

### Prerequisites

- Node.js 18+ with npm
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd practicum-2-3
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

3. Install backend dependencies:
```bash
cd ../backend
npm install
```

### Running Locally

1. Start the Strapi backend:
```bash
cd backend
npm run develop
# Available at http://localhost:1337/admin
```

2. In another terminal, start the Next.js frontend:
```bash
cd frontend
npm run dev
# Available at http://localhost:3000
```

3. Create a Strapi admin account at http://localhost:1337/admin

4. Create content types and sample data in the Strapi admin panel

## Key Features

### Authentication
- JWT-based authentication
- Protected routes and API endpoints
- User registration and login
- Session management in localStorage

### Content Management
- Article creation, editing, deletion
- Draft and publish workflow
- Rich text editor support
- Category and author management

### Search & Pagination
- Full-text search with filters
- Configurable pagination
- Sort options (newest, oldest, alphabetical)

### Dashboard
- User profile management
- Content management interface
- File upload functionality
- Analytics and statistics

## API Endpoints

### Articles
- `GET /api/articles` - List articles with pagination and search
- `GET /api/articles/:id` - Get single article
- `POST /api/articles` - Create article (authenticated)
- `PUT /api/articles/:id` - Update article (authenticated)
- `DELETE /api/articles/:id` - Delete article (authenticated)

### Authentication
- `POST /api/auth/local/register` - Register new user
- `POST /api/auth/local` - Login
- `GET /api/users/me` - Get current user (authenticated)

### Upload
- `POST /api/upload` - Upload files (authenticated)

## Deployment

### Backend (Railway)

1. Create a Railway account at https://railway.app
2. Connect your GitHub repository
3. Set environment variables:
   - `NODE_ENV=production`
   - `DATABASE_FILENAME=./data/production.db`
4. Deploy and note the API URL

### Frontend (Vercel)

1. Create a Vercel account at https://vercel.com
2. Import your GitHub repository
3. Set environment variable:
   - `NEXT_PUBLIC_API_URL=<your-railway-backend-url>/api`
4. Deploy

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:1337/api
```

### Backend (.env)
```
HOST=0.0.0.0
PORT=1337
APP_KEYS=your-secret-key
JWT_SECRET=your-jwt-secret
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

## Architecture Decisions

1. **Headless CMS**: Separating content from presentation allows for flexible frontend implementations and easier scaling
2. **Next.js Server Components**: Reduces JavaScript sent to the client and improves initial load time
3. **Strapi**: Open-source headless CMS with powerful API and plugin system
4. **Railway**: Simplified deployment with automatic scaling and monitoring
5. **Vercel**: Optimized platform for Next.js applications with edge functions

## Testing

Run frontend tests:
```bash
cd frontend
npm run test
```

Run backend tests:
```bash
cd backend
npm run test
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
1. Check the documentation in `/docs`
2. Review the C4 diagrams for architecture understanding
3. Check Strapi documentation at https://docs.strapi.io
4. Check Next.js documentation at https://nextjs.org/docs