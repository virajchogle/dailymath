# Deployment Guide for DailyMath

This guide will walk you through deploying DailyMath to production.

## Prerequisites

1. GitHub account
2. MongoDB Atlas account (free tier)
3. Vercel account (for frontend)
4. Render or Railway account (for backend)

## Step 1: Setup MongoDB Atlas (Database)

1. **Create Account**: Go to https://www.mongodb.com/cloud/atlas and sign up
2. **Create Cluster**:
   - Click "Build a Database"
   - Choose "FREE" (M0 Sandbox)
   - Select a cloud provider and region closest to your users
   - Click "Create Cluster"
3. **Configure Database Access**:
   - Go to "Database Access" in left sidebar
   - Click "Add New Database User"
   - Create username and password (save these!)
   - Grant "Read and write to any database" permission
4. **Configure Network Access**:
   - Go to "Network Access" in left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"
5. **Get Connection String**:
   - Go back to "Database" 
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Replace `myFirstDatabase` with `dailymath`
   - Save this - you'll need it for backend deployment

## Step 2: Deploy Backend (Using Render)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Create Render Account**: Go to https://render.com and sign up with GitHub

3. **Create New Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: `dailymath-backend`
     - **Region**: Choose closest to your users
     - **Branch**: `main`
     - **Root Directory**: `backend`
     - **Runtime**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Plan**: Free

4. **Add Environment Variables**:
   Click "Advanced" and add:
   ```
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=<your-mongodb-atlas-connection-string>
   JWT_SECRET=<generate-a-random-secure-string>
   ```
   
   To generate JWT_SECRET:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

5. **Deploy**: Click "Create Web Service"

6. **Save Backend URL**: After deployment, copy your backend URL (e.g., `https://dailymath-backend.onrender.com`)

## Step 3: Deploy Frontend (Using Vercel)

1. **Update API URL**: 
   
   Edit `frontend/src/context/AuthContext.tsx`:
   ```typescript
   const API_URL = import.meta.env.VITE_API_URL || '/api';
   ```

   Create `frontend/.env.production`:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```

2. **Create Vercel Account**: Go to https://vercel.com and sign up with GitHub

3. **Import Project**:
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Vite
     - **Root Directory**: `frontend`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **Install Command**: `npm install`

4. **Add Environment Variables**:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```

5. **Deploy**: Click "Deploy"

6. **Configure CORS**:
   
   Update `backend/server.js` to allow your Vercel domain:
   ```javascript
   app.use(cors({
     origin: [
       'http://localhost:3000',
       'https://your-app.vercel.app'
     ],
     credentials: true
   }));
   ```
   
   Commit and push changes - Render will auto-deploy.

## Step 4: Verify Deployment

1. **Test Backend**:
   ```bash
   curl https://your-backend-url.onrender.com/api/health
   ```
   Should return: `{"status":"ok","message":"DailyMath API is running"}`

2. **Test Frontend**:
   - Visit your Vercel URL
   - Try registering a new user
   - Solve today's question
   - Check leaderboard and profile

## Alternative: Railway Deployment (Backend)

If you prefer Railway over Render:

1. **Create Railway Account**: Go to https://railway.app
2. **New Project**:
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
3. **Add MongoDB**:
   - Click "New" → "Database" → "Add MongoDB"
   - Railway will auto-generate connection string
4. **Configure Service**:
   - Select your backend service
   - Add environment variables:
     ```
     NODE_ENV=production
     JWT_SECRET=<your-secret>
     ```
   - Railway automatically sets MONGODB_URI if using their MongoDB
5. **Deploy**: Railway auto-deploys on push

## Troubleshooting

### Backend Issues

**Problem**: Cannot connect to database
- **Solution**: Check MongoDB Atlas Network Access allows your backend IP
- Use "Allow Access from Anywhere" (0.0.0.0/0) for testing

**Problem**: 502 Bad Gateway
- **Solution**: Check environment variables are set correctly
- Check logs in Render/Railway dashboard

### Frontend Issues

**Problem**: API calls failing
- **Solution**: Check CORS configuration in backend
- Verify VITE_API_URL is correct
- Check backend is running

**Problem**: "Network Error"
- **Solution**: Open browser console, check actual API URL being called
- Verify backend health endpoint works

### General Tips

1. **Check Logs**: Both Render and Vercel provide logs - check them first
2. **Environment Variables**: Double-check all variables are set correctly
3. **CORS**: Most issues are CORS-related - ensure backend allows your frontend domain
4. **Database**: Verify MongoDB Atlas user has correct permissions

## Production Optimizations

1. **Backend**:
   - Add rate limiting (express-rate-limit)
   - Add request logging (morgan)
   - Add error tracking (Sentry)
   - Use PM2 for process management

2. **Frontend**:
   - Enable Vercel Analytics
   - Add error boundary components
   - Implement service worker for offline support

3. **Database**:
   - Add database indexes for better performance
   - Set up automated backups in MongoDB Atlas

## Monitoring

1. **Render**: Check "Logs" and "Metrics" tabs
2. **Vercel**: Check "Analytics" and "Deployments"
3. **MongoDB Atlas**: Check "Monitoring" for database performance

## Cost Estimates

- **MongoDB Atlas**: FREE (M0 tier - 512MB storage)
- **Render**: FREE (but sleeps after inactivity)
- **Vercel**: FREE (generous hobby plan)

**Total: $0/month** for low-moderate traffic! 🎉

For production with more traffic, consider:
- Render: $7/month (always on)
- MongoDB Atlas: $9/month (M10 tier)
- Vercel: Usually stays free unless very high traffic

## Custom Domain (Optional)

### Vercel:
1. Go to project settings → "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions

### Render:
1. Go to service settings → "Custom Domain"
2. Add your domain
3. Update DNS records as shown

---

**You're all set! 🚀**

If you encounter any issues, check the logs first, and ensure all environment variables are correctly set.

