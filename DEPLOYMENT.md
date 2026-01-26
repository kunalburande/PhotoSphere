# Deployment Guide - Photography Platform

## Overview

This guide covers deploying the full-stack photography platform to production on various cloud platforms.

**Tech Stack:**
- Frontend: React 18 + Vite (static site)
- Backend: Node.js/Express (API server)
- Database: MongoDB
- File Storage: AWS S3 or Azure Blob Storage (recommended) or local filesystem

---

## Part 1: Pre-Deployment Checklist

- [ ] All `.env` variables configured
- [ ] JWT_SECRET is strong and random (minimum 32 characters)
- [ ] MongoDB Atlas cluster created and accessible
- [ ] All tests passing locally
- [ ] Security headers configured in backend
- [ ] CORS origins whitelist updated for production domain
- [ ] Image upload path configured for cloud storage (not local)
- [ ] Database backups enabled
- [ ] Email service integrated (optional but recommended)

---

## Part 2: Environment Variables

### Backend `.env` (Production)

```env
# Server
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/photoportfolio?retryWrites=true&w=majority

# JWT
JWT_SECRET=your-very-long-random-secret-key-minimum-32-characters-here

# Frontend
CLIENT_URL=https://yourdomainname.com

# File Upload (AWS S3)
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_S3_BUCKET=your-bucket-name
AWS_REGION=us-east-1

# Optional: Email Service
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Optional: Stripe Payment
STRIPE_SECRET_KEY=sk_live_your_stripe_key
```

### Frontend `.env` (Production)

```env
VITE_API_URL=https://api.yourdomainname.com
NODE_ENV=production
```

---

## Part 3: Database Setup (MongoDB Atlas)

### Step 1: Create MongoDB Atlas Cluster
1. Go to https://cloud.mongodb.com
2. Create free cluster or paid tier
3. Configure network access (IP whitelist)
4. Create database user with strong password
5. Copy connection string

### Step 2: Create Collections
```javascript
// Run in MongoDB Compass or Atlas Web Shell
db.createCollection("users")
db.createCollection("products")
db.createCollection("orders")
db.createCollection("bookings")
db.createCollection("carts")

// Create indexes for better query performance
db.users.createIndex({ email: 1 }, { unique: true })
db.products.createIndex({ photographer: 1 })
db.orders.createIndex({ userId: 1 })
db.orders.createIndex({ createdAt: -1 })
db.carts.createIndex({ userId: 1 }, { unique: true })
```

### Step 3: Seed Production Data
```bash
cd backend
MONGODB_URI="your_production_connection_string" NODE_ENV=production npm run seed
```

---

## Part 4: Deployment Options

### Option A: Deploy on Railway.app (Recommended for Beginners)

Railway is the simplest option for full-stack deployment.

#### Backend Deployment

1. **Create Railway Account**
   - Go to https://railway.app
   - Sign in with GitHub

2. **Connect Backend Repository**
   - Click "New Project"
   - Select "GitHub Repo"
   - Select your photography-platform repo
   - Select `backend` as root directory

3. **Configure Environment Variables**
   - Go to Variables tab
   - Add all variables from `.env`

4. **Deploy**
   - Push to GitHub main branch
   - Railway auto-deploys on push
   - Get public URL from Deployments tab

#### Frontend Deployment

1. **Build Frontend**
   ```bash
   npm run build
   ```
   Creates `dist/` folder

2. **Deploy to Vercel**
   - Go to https://vercel.com
   - Click "Import Project"
   - Select GitHub repo
   - Framework: Vite
   - Environment: Add `VITE_API_URL=https://your-railway-backend-url`
   - Deploy

   OR

   **Deploy to Netlify**
   - Go to https://netlify.com
   - Click "New site from Git"
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Add environment variable `VITE_API_URL`
   - Deploy

---

### Option B: Deploy on Heroku (Legacy)

Heroku is sunsetting its free tier but still available.

#### Backend on Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Add MongoDB
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set JWT_SECRET=your-secret-key
heroku config:set CLIENT_URL=https://your-frontend-url.com

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

#### Frontend on Netlify

1. Build: `npm run build`
2. Connect `dist/` folder to Netlify
3. Set environment variable: `VITE_API_URL=https://your-heroku-app.herokuapp.com`

---

### Option C: Deploy on AWS (Advanced)

#### Backend (Elastic Beanstalk)

```bash
# Install EB CLI
pip install awsebcli --upgrade --user

# Create EB app in backend folder
cd backend
eb init -p node.js-18 photo-platform
eb create photo-platform-env

# Configure environment
eb setenv MONGODB_URI=your_connection_string \
          JWT_SECRET=your_secret \
          CLIENT_URL=https://your-frontend.com \
          NODE_ENV=production

# Deploy
git push

# Monitor
eb logs
```

#### Frontend (S3 + CloudFront)

```bash
# Build
npm run build

# Create S3 bucket
aws s3 mb s3://yourdomainname-frontend

# Upload build
aws s3 sync dist/ s3://yourdomainname-frontend

# Create CloudFront distribution pointing to S3

# Set CNAME to your domain in Route53

# Done!
```

---

### Option D: Docker Deployment

For more control, use Docker.

#### Backend Dockerfile

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

#### Docker Compose

```yaml
version: '3'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGODB_URI: ${MONGODB_URI}
      JWT_SECRET: ${JWT_SECRET}
      CLIENT_URL: ${CLIENT_URL}
    depends_on:
      - mongo
  
  mongo:
    image: mongo:6
    volumes:
      - mongo-data:/data/db
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_PASSWORD}

  frontend:
    build:
      context: .
      dockerfile: frontend.Dockerfile
    ports:
      - "80:3000"
    environment:
      VITE_API_URL: ${API_URL}

volumes:
  mongo-data:
```

#### Deploy with Docker

```bash
# Build images
docker-compose build

# Start services
docker-compose up -d

# View logs
docker-compose logs -f backend
```

---

## Part 5: File Upload Configuration

### Option A: Local Filesystem (Development Only)

```javascript
// backend/routes/products.js
const path = require('path');
const uploadDir = path.join(__dirname, '../uploads');

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

app.use('/uploads', express.static(uploadDir));
```

### Option B: AWS S3 (Production Recommended)

```bash
npm install aws-sdk
```

```javascript
// backend/routes/products.js
const AWS = require('aws-sdk');

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

const uploadS3 = async (file) => {
  const params = {
    Bucket: process.env.AWS_S3_BUCKET,
    Key: `products/${Date.now()}-${file.originalname}`,
    Body: file.buffer,
    ContentType: file.mimetype,
    ACL: 'public-read'
  };
  
  return s3.upload(params).promise();
};

router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    const result = await uploadS3(req.file);
    res.json({ imageUrl: result.Location });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Option C: Azure Blob Storage

```bash
npm install @azure/storage-blob
```

```javascript
const { BlobServiceClient } = require('@azure/storage-blob');

const blobClient = BlobServiceClient.fromConnectionString(
  process.env.AZURE_STORAGE_CONNECTION_STRING
);

const uploadBlob = async (file) => {
  const containerClient = blobClient.getContainerClient('products');
  const blockBlobClient = containerClient.getBlockBlobClient(
    `${Date.now()}-${file.originalname}`
  );
  
  await blockBlobClient.uploadData(file.buffer, {
    blobHTTPHeaders: { blobContentType: file.mimetype }
  });
  
  return blockBlobClient.url;
};
```

---

## Part 6: Security Hardening

### Backend Security

1. **HTTPS Only**
   ```javascript
   // server.js
   if (process.env.NODE_ENV === 'production') {
     app.use((req, res, next) => {
       if (req.header('x-forwarded-proto') !== 'https') {
         res.redirect(`https://${req.header('host')}${req.url}`);
       } else {
         next();
       }
     });
   }
   ```

2. **Security Headers**
   ```bash
   npm install helmet
   ```
   ```javascript
   const helmet = require('helmet');
   app.use(helmet());
   ```

3. **Rate Limiting**
   ```bash
   npm install express-rate-limit
   ```
   ```javascript
   const rateLimit = require('express-rate-limit');
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100
   });
   
   app.use('/api/', limiter);
   app.use('/api/auth/login', rateLimit({ max: 5 }));
   ```

4. **Input Validation**
   - Already implemented in backend routes
   - Continue using express-validator

5. **CORS Whitelist**
   ```javascript
   const cors = require('cors');
   
   const allowedOrigins = [
     'https://yourdomainname.com',
     'https://www.yourdomainname.com'
   ];
   
   app.use(cors({
     origin: (origin, callback) => {
       if (allowedOrigins.includes(origin) || !origin) {
         callback(null, true);
       } else {
         callback(new Error('CORS not allowed'));
       }
     }
   }));
   ```

### Frontend Security

1. **Environment Variables**
   - Never commit `.env` to Git
   - Use `.env.local` locally
   - Set in deployment platform UI

2. **CSP Headers** (set in backend)
   ```javascript
   app.use(helmet.contentSecurityPolicy({
     directives: {
       defaultSrc: ["'self'"],
       scriptSrc: ["'self'", "'unsafe-inline'"],
       styleSrc: ["'self'", "'unsafe-inline'"]
     }
   }));
   ```

---

## Part 7: Monitoring & Logging

### Backend Logging

```bash
npm install winston
```

```javascript
// backend/config/logger.js
const winston = require('winston');

module.exports = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Error Tracking

```bash
npm install @sentry/node
```

```javascript
const Sentry = require('@sentry/node');

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.errorHandler());
```

### Uptime Monitoring

Use services like:
- **UptimeRobot** (free)
- **Pingdom** (paid)
- **Datadog** (comprehensive)

---

## Part 8: Performance Optimization

### Frontend

1. **Image Optimization**
   ```javascript
   // Use responsive images
   <img 
     srcSet="small.jpg 480w, medium.jpg 1024w, large.jpg 1920w"
     sizes="(max-width: 600px) 480px, 1024px"
   />
   ```

2. **Code Splitting**
   ```javascript
   // React Router already supports lazy loading
   const Shop = lazy(() => import('./pages/Shop'));
   ```

3. **Caching**
   - Static files: 1 year cache
   - API responses: 5-60 minutes based on data freshness

### Backend

1. **Database Indexes** (already created)
2. **Connection Pooling**
   ```javascript
   mongoose.connect(MONGODB_URI, {
     maxPoolSize: 10,
     minPoolSize: 2
   });
   ```

3. **Response Compression**
   ```bash
   npm install compression
   ```
   ```javascript
   const compression = require('compression');
   app.use(compression());
   ```

---

## Part 9: Backup & Disaster Recovery

### Database Backups

**MongoDB Atlas:**
- Automatic backups every 6 hours
- Snapshots retained for 35 days
- Enable Continuous Backups for point-in-time recovery

**Manual Backup:**
```bash
mongodump --uri "mongodb+srv://user:pass@cluster.mongodb.net/photoportfolio" \
          --out ./backups/$(date +%Y%m%d)
```

### Code Backups

- Use GitHub with branch protection on main
- Enable 2FA on account
- Regular tag releases

---

## Part 10: Domain & SSL Setup

### Domain Registration

Register at:
- Namecheap
- GoDaddy
- Route53
- Google Domains

### SSL Certificate

#### Option A: Let's Encrypt (Free)
```bash
# Using Certbot
sudo certbot certonly --standalone -d yourdomainname.com -d www.yourdomainname.com
```

#### Option B: Platform Native
- Railway: Auto SSL via Cloudflare
- Vercel: Auto SSL included
- Heroku: Free SSL included
- AWS: Free via ACM

### DNS Configuration

```
Frontend (Vercel/Netlify):
A Record: @ → IP provided by platform
CNAME: www → your-site.vercel.app

Backend (Railway):
CNAME: api → your-app.up.railway.app

Email (Optional):
MX Record: 10 mail.yourdomainname.com
```

---

## Part 11: Post-Deployment Checklist

- [ ] Test all API endpoints on production
- [ ] Verify login/registration flow
- [ ] Test product upload (photographers)
- [ ] Test checkout process
- [ ] Check image loading performance
- [ ] Monitor error logs for issues
- [ ] Set up alerting for critical errors
- [ ] Load test with Apache Bench or Artillery
- [ ] Security audit with OWASP ZAP
- [ ] Performance check with Lighthouse
- [ ] Set up automated backups
- [ ] Document rollback procedures
- [ ] Monitor database disk usage
- [ ] Set up uptime monitoring
- [ ] Create maintenance window procedures

---

## Part 12: Troubleshooting

### Backend won't start
```bash
# Check if port is in use
lsof -i :5000

# Check environment variables
echo $MONGODB_URI

# Check logs
npm run dev 2>&1 | tee debug.log
```

### CORS errors
- Verify `CLIENT_URL` matches frontend domain
- Check `allowedOrigins` array includes frontend URL

### Database connection failing
- Verify connection string
- Check IP whitelist on MongoDB Atlas
- Test with MongoDB Compass

### Images not loading
- Verify S3 bucket public access settings
- Check bucket CORS configuration
- Verify URL format in database

### Build failing on platform
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node version compatibility
- Verify all env variables set

---

## Quick Deploy Commands

### Railway.app
```bash
# Connect GitHub and auto-deploys on push
git push origin main
```

### Vercel/Netlify
```bash
# Build and deploy
npm run build
vercel --prod  # or netlify deploy --prod
```

### Heroku
```bash
git push heroku main
```

### Docker to AWS ECS
```bash
# Build, tag, push to ECR
docker build -t photo-platform .
aws ecr get-login-password | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com
docker tag photo-platform:latest $AWS_ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/photo-platform:latest
docker push $AWS_ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com/photo-platform:latest
```

---

## Recommended Deployment Stack for Production

**Optimal Setup:**
- **Frontend:** Vercel or Netlify (free tier includes SSL)
- **Backend:** Railway.app or Render.com ($5-7/month)
- **Database:** MongoDB Atlas (free tier for small projects)
- **Storage:** AWS S3 or Backblaze B2 (pay-as-you-go)
- **CDN:** Cloudflare (free)
- **Monitoring:** Sentry (free tier)
- **Analytics:** Posthog or Plausible (optional)

**Estimated Monthly Cost:**
- Frontend: $0 (Vercel free)
- Backend: $7 (Railway starter)
- Database: $0 (MongoDB free)
- Storage: $1-5 (S3)
- **Total: $8-12/month**

---

## Support & Resources

- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Railway Docs](https://docs.railway.app/)
- [Vercel Docs](https://vercel.com/docs)
- [Express Production Checklist](https://expressjs.com/en/advanced/best-practice-performance.html)
- [OWASP Security Checklist](https://cheatsheetseries.owasp.org/)

