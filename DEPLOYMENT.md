# Deployment Guide

This guide will help you deploy the Royal Palace Hotel booking system to production.

## 🚀 Quick Deployment Options

### Option 1: Railway (Recommended for beginners)
1. Fork this repository
2. Connect to Railway
3. Set environment variables
4. Deploy automatically

### Option 2: Heroku
1. Create Heroku app
2. Add PostgreSQL addon
3. Set environment variables
4. Deploy using Git

### Option 3: DigitalOcean App Platform
1. Connect GitHub repository
2. Configure build settings
3. Set environment variables
4. Deploy

## 📋 Prerequisites

- GitHub account
- Node.js and Python knowledge
- Database hosting (PostgreSQL recommended)
- Domain name (optional)

## 🔧 Environment Variables

### Backend (.env)
```bash
# Database
DATABASE_URL=postgresql://username:password@host:port/database_name

# Security
SECRET_KEY=your-super-secret-production-key

# JWT
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS (add your frontend domains)
ALLOWED_ORIGINS=https://yourdomain.com,https://admin.yourdomain.com
```

### Frontend (.env)
```bash
VITE_API_BASE_URL=https://your-backend-api.com
```

### Admin Panel (.env)
```bash
VITE_API_BASE_URL=https://your-backend-api.com
```

## 🗄️ Database Setup

### PostgreSQL (Recommended for Production)

1. **Create Database**
```sql
CREATE DATABASE royal_palace_db;
CREATE USER royal_palace_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE royal_palace_db TO royal_palace_user;
```

2. **Update Backend**
```python
# In backend/database.py
DATABASE_URL = "postgresql://royal_palace_user:your_password@localhost/royal_palace_db"
```

### Alternative: SQLite (Development only)
- Good for development and small projects
- Not recommended for production

## 🌐 Domain Configuration

### Frontend Domain
- `yourdomain.com` - Main hotel website
- `admin.yourdomain.com` - Admin panel (optional)

### Backend API
- `api.yourdomain.com` - Backend API
- Or use subdirectory: `yourdomain.com/api`

## 🔒 Security Checklist

- [ ] Change default admin password
- [ ] Use strong SECRET_KEY
- [ ] Enable HTTPS
- [ ] Set up CORS properly
- [ ] Use environment variables
- [ ] Regular database backups
- [ ] Monitor logs
- [ ] Set up rate limiting

## 📊 Monitoring

### Recommended Tools
- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry
- **Performance**: New Relic, DataDog
- **Logs**: Papertrail, Loggly

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        uses: railway/deploy@v1
        with:
          railway_token: ${{ secrets.RAILWAY_TOKEN }}
```

## 🚨 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check ALLOWED_ORIGINS in backend
   - Verify frontend URLs are correct

2. **Database Connection**
   - Verify DATABASE_URL format
   - Check database credentials
   - Ensure database is accessible

3. **Build Failures**
   - Check Node.js version
   - Verify all dependencies installed
   - Check for TypeScript errors

4. **Authentication Issues**
   - Verify SECRET_KEY is set
   - Check JWT token expiration
   - Ensure admin user exists

## 📞 Support

For deployment issues:
1. Check the logs
2. Verify environment variables
3. Test locally first
4. Create an issue with details

## 🎯 Production Checklist

- [ ] Environment variables configured
- [ ] Database migrated and seeded
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] Admin user created
- [ ] Backup strategy in place
- [ ] Monitoring set up
- [ ] Error tracking configured
- [ ] Performance optimized
- [ ] Security audit completed
