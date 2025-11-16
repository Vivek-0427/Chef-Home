# Deployment Guide

## Prerequisites for Production Deployment

1. **Server/Hosting Platform**
   - Linux-based server (Ubuntu/Debian recommended)
   - Minimum 2GB RAM, 2 CPU cores
   - Node.js v14 or higher
   - MongoDB database (local or cloud instance)
   - Reverse proxy server (Nginx recommended)

2. **Domain and SSL**
   - Registered domain name
   - SSL certificate (Let's Encrypt or commercial)

3. **Environment Variables**
   - JWT_SECRET (strong random string)
   - MONGODB_URI (production database connection string)
   - PORT (typically 80 or 443)

## Deployment Options

### Option 1: Traditional Server Deployment

#### 1. Server Setup
```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-4.4.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/4.4 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-4.4.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### 2. Application Deployment
```bash
# Clone repository
git clone <repository-url>
cd chef-booking-app

# Install backend dependencies
cd backend
npm install

# Install PM2 for process management
sudo npm install -g pm2

# Start backend with PM2
pm2 start src/server.js --name "chef-backend"

# Build frontend (if using a build process)
cd ../frontend
# For static files, no build step needed

# Configure Nginx
sudo nano /etc/nginx/sites-available/chef-booking-app
```

#### 3. Nginx Configuration
```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Redirect all HTTP requests to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name your-domain.com;

    ssl_certificate /path/to/ssl/cert.pem;
    ssl_certificate_key /path/to/ssl/key.pem;

    # Proxy to backend API
    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Serve frontend static files
    location / {
        root /path/to/chef-booking-app/frontend/src;
        index index.html;
        try_files $uri $uri/ =404;
    }
}
```

#### 4. Enable and Restart Nginx
```bash
sudo ln -s /etc/nginx/sites-available/chef-booking-app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Option 2: Cloud Platform Deployment (Heroku)

#### 1. Backend Deployment
```bash
# Navigate to backend directory
cd backend

# Create Heroku app
heroku create your-app-name-backend

# Set environment variables
heroku config:set JWT_SECRET=your-strong-secret
heroku config:set MONGODB_URI=your-production-mongodb-uri

# Deploy
git init
heroku git:remote -a your-app-name-backend
git add .
git commit -m "Deploy backend to Heroku"
git push heroku master
```

#### 2. Frontend Deployment
For static frontend, you can use:
- Netlify
- Vercel
- GitHub Pages
- Or deploy to the same Heroku app with a buildpack

### Option 3: Docker Deployment

#### 1. Create Dockerfile for Backend
```dockerfile
FROM node:14

WORKDIR /app

COPY backend/package*.json ./
RUN npm install

COPY backend/ .

EXPOSE 5000

CMD ["npm", "start"]
```

#### 2. Create Docker Compose File
```yaml
version: '3.8'

services:
  backend:
    build:
      context: .
      dockerfile: Dockerfile.backend
    ports:
      - "5000:5000"
    environment:
      - JWT_SECRET=your-secret-key
      - MONGODB_URI=mongodb://mongo:27017/chefbooking
    depends_on:
      - mongo

  mongo:
    image: mongo:4.4
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./frontend/src:/var/www/html
    depends_on:
      - backend

volumes:
  mongo-data:
```

#### 3. Run with Docker Compose
```bash
docker-compose up -d
```

## Environment Variables

### Backend
```bash
JWT_SECRET=your-super-secret-jwt-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/chefbooking
PORT=5000
NODE_ENV=production
```

### Frontend
Update API URL in `frontend/src/app.js`:
```javascript
const API_URL = 'https://your-domain.com/api'; // For production
```

## Security Considerations

1. **Change Default Secrets**
   - Update JWT_SECRET in production
   - Use strong, random secrets

2. **Database Security**
   - Use authentication for MongoDB
   - Restrict database access
   - Regular backups

3. **HTTPS Only**
   - Always use HTTPS in production
   - Redirect HTTP to HTTPS

4. **Rate Limiting**
   - Implement rate limiting for API endpoints
   - Prevent brute force attacks

5. **Input Validation**
   - Validate all user inputs
   - Sanitize data before storing

## Monitoring and Maintenance

### Logging
- Implement structured logging
- Monitor error rates
- Track user activity

### Backups
- Regular database backups
- Store backups in secure location
- Test restore procedures

### Updates
- Regular security updates for dependencies
- Monitor for vulnerabilities
- Update Node.js and MongoDB versions

### Performance
- Monitor server resources
- Optimize database queries
- Implement caching where appropriate

## Troubleshooting

### Common Issues

1. **Application not starting**
   - Check PM2 logs: `pm2 logs`
   - Verify environment variables
   - Check port availability

2. **Database connection errors**
   - Verify MongoDB is running
   - Check connection string
   - Ensure network access

3. **Nginx configuration errors**
   - Test config: `nginx -t`
   - Check file permissions
   - Verify paths in config

4. **SSL certificate issues**
   - Check certificate validity
   - Verify certificate paths
   - Renew certificates before expiration

### Useful Commands

```bash
# Check application status
pm2 status

# View logs
pm2 logs

# Restart application
pm2 restart chef-backend

# Check system resources
htop

# Check disk usage
df -h

# Check network connections
netstat -tulpn
```

## Scaling Considerations

### Horizontal Scaling
- Use load balancer for multiple backend instances
- Implement session storage (Redis)
- Use CDN for static assets

### Database Scaling
- Implement database indexing
- Consider database sharding for large datasets
- Use read replicas for high-traffic applications

### Caching
- Implement Redis for session storage
- Use in-memory caching for frequently accessed data
- Consider CDN for static assets