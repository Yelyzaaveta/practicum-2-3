# Deployment Guide

This guide explains how to deploy the Headless CMS application to production using Railway (backend) and Vercel (frontend).

## Prerequisites

- GitHub account with repository access
- Railway account (https://railway.app)
- Vercel account (https://vercel.com)
- Git installed locally

## Backend Deployment (Strapi on Railway)

### Step 1: Prepare the Backend

1. Ensure your backend code is committed to GitHub:
```bash
cd backend
git add .
git commit -m "Prepare backend for deployment"
```

2. Create a `.env.production` file for production environment:
```
NODE_ENV=production
HOST=0.0.0.0
PORT=1337
APP_KEYS=<generate-random-key>
JWT_SECRET=<generate-random-secret>
API_TOKEN_SALT=<generate-random-salt>
DATABASE_CLIENT=postgres
DATABASE_HOST=<railway-postgres-host>
DATABASE_PORT=5432
DATABASE_NAME=<database-name>
DATABASE_USERNAME=<username>
DATABASE_PASSWORD=<password>
```

### Step 2: Create Railway Project

1. Go to https://railway.app and log in
2. Click "Create Project" → "Deploy from GitHub"
3. Select your repository
4. Railway will detect the Node.js project

### Step 3: Configure Railway Services

1. **Add PostgreSQL Database**:
   - Click "Add Service" → "PostgreSQL"
   - Railway will provision a managed PostgreSQL instance
   - Environment variables are automatically added

2. **Configure Environment Variables**:
   - Go to Settings → Variables
   - Add production environment variables
   - Railway will expose `DATABASE_URL` automatically

3. **Set Build Command**:
   - In deployment settings, set build command to:
   ```bash
   npm install && npm run build
   ```

4. **Set Start Command**:
   ```bash
   npm start
   ```

### Step 4: Deploy

1. Railway automatically deploys on git push to main branch
2. Monitor deployment progress in Railway dashboard
3. Once deployed, note the API URL (e.g., `https://your-api.railway.app`)

### Step 5: Create Admin User

1. Visit your deployed Strapi admin URL: `https://your-api.railway.app/admin`
2. Create your first admin account
3. Set up content types and sample data

## Frontend Deployment (Next.js on Vercel)

### Step 1: Prepare the Frontend

1. Ensure all code is committed:
```bash
cd frontend
git add .
git commit -m "Prepare frontend for deployment"
```

2. Update `.env.production.local` with your backend URL:
```
NEXT_PUBLIC_API_URL=https://your-api.railway.app/api
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com and log in
2. Click "Add New..." → "Project"
3. Select your GitHub repository
4. Vercel will auto-detect Next.js

### Step 3: Configure Environment Variables

1. In Project Settings → Environment Variables, add:
   ```
   NEXT_PUBLIC_API_URL=https://your-api.railway.app/api
   ```

2. Apply variables to Production environment

### Step 4: Deploy

1. Click "Deploy"
2. Vercel builds and deploys automatically
3. Get your deployment URL (e.g., `https://your-app.vercel.app`)

### Step 5: Update Backend CORS

1. Go back to your Strapi admin panel
2. Settings → Middlewares → CORS
3. Add your Vercel domain to allowed origins:
   ```
   https://your-app.vercel.app
   ```

## Post-Deployment Checklist

- [ ] Backend API is accessible
- [ ] Frontend loads successfully
- [ ] Login/registration works
- [ ] Can create and publish content
- [ ] File upload functionality works
- [ ] Search and pagination work
- [ ] Pages are indexed by search engines
- [ ] SSL certificates are valid
- [ ] API rate limiting is configured
- [ ] Error logging is set up
- [ ] Backups are configured for database
- [ ] DNS is properly configured

## Environment Variables Reference

### Backend (Strapi)
```
# Required
NODE_ENV=production
HOST=0.0.0.0
PORT=1337
APP_KEYS=<production-key>
JWT_SECRET=<jwt-secret>
API_TOKEN_SALT=<salt>
DATABASE_CLIENT=postgres
DATABASE_URL=<railway-postgres-url>

# Optional
SMTP_HOST=<email-service>
SMTP_PORT=587
SMTP_USER=<email>
SMTP_PASS=<password>
```

### Frontend (Next.js)
```
NEXT_PUBLIC_API_URL=https://your-api.railway.app/api
NODE_ENV=production
```

## Monitoring & Maintenance

### Railway Dashboard
- Monitor deployment logs
- View CPU and memory usage
- Check database performance
- View error logs

### Vercel Dashboard
- Check deployment history
- View function logs
- Monitor analytics
- View error tracking

## Common Issues & Solutions

### Issue: Frontend can't connect to backend
**Solution**: 
- Check CORS settings in Strapi
- Verify API URL in .env.local
- Check that both services are running

### Issue: Database connection failing
**Solution**:
- Verify DATABASE_URL is correct
- Check PostgreSQL service is running on Railway
- Ensure firewall rules allow connections

### Issue: File uploads not working
**Solution**:
- Check file upload permissions on Railway
- Verify storage service is configured
- Check file size limits

### Issue: Slow API responses
**Solution**:
- Enable caching
- Optimize database queries
- Add pagination to large datasets
- Consider adding Redis for caching

## Scaling Recommendations

As traffic grows, consider:

1. **Database**: Enable connection pooling, add read replicas
2. **Backend**: Add multiple instances behind load balancer
3. **Frontend**: Vercel handles scaling automatically
4. **Caching**: Add Redis for session and API response caching
5. **Storage**: Migrate to S3 for media files
6. **CDN**: Enable CDN for static assets

## Security Hardening

1. Enable rate limiting on API endpoints
2. Use HTTPS for all connections
3. Implement API key authentication for programmatic access
4. Set strong JWT expiration times
5. Regular security audits and dependency updates
6. Monitor logs for suspicious activity
7. Enable two-factor authentication for admin accounts

## Backup & Disaster Recovery

1. **Database Backups**: Railway automatically backs up PostgreSQL
2. **Code Backups**: GitHub repository serves as backup
3. **Media Files**: Store in S3 with cross-region replication
4. **Recovery Plan**: Document and test recovery procedures
5. **Disaster Scenarios**: Plan for database corruption, code loss, service outages

## Cost Optimization

- Railway: ~$10-50/month (depending on usage)
- Vercel: Free tier adequate for most projects, paid for advanced features
- PostgreSQL: Included in Railway pricing
- Domain: ~$10/year
- CDN: Free with Vercel, paid options available

## Next Steps

1. Set up monitoring and alerting
2. Configure automated backups
3. Implement CI/CD pipeline for automated testing
4. Set up error tracking (Sentry, Rollbar)
5. Monitor performance and optimize
6. Plan for scaling as traffic grows
