# Deployment Guide - Insurance Portal

This guide will help you deploy your Insurance Portal to various hosting platforms.

---

## 🚀 Quick Deploy Options

Choose your preferred platform:

1. **Railway** (Recommended - Easiest for beginners)
2. **Render** (Good free tier)
3. **Vercel** (Great for Node.js apps)
4. **Heroku** (Popular choice)

---

## ⚡ Option 1: Railway (RECOMMENDED - EASIEST)

Railway is the easiest option with great Node.js support and free tier.

### Step 1: Prepare Your Project

Your project is already configured! No changes needed.

### Step 2: Deploy to Railway

1. **Go to Railway:**
   - Visit: https://railway.app
   - Click "Start a New Project"
   - Sign in with GitHub

2. **Deploy from GitHub:**
   - Click "Deploy from GitHub repo"
   - Authorize Railway to access your GitHub
   - Select your repository (or create one first)

3. **OR Deploy from Local:**
   - Install Railway CLI:
     ```bash
     npm install -g @railway/cli
     ```
   - Login:
     ```bash
     railway login
     ```
   - Initialize and deploy:
     ```bash
     railway init
     railway up
     ```

4. **Add Environment Variables:**
   - In Railway dashboard, go to your project
   - Click "Variables" tab
   - Add these variables:
     ```
     NODE_ENV=production
     PORT=3000
     SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
     SUPABASE_ANON_KEY=your-anon-key
     SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
     ```

5. **Generate Domain:**
   - Click "Settings" → "Generate Domain"
   - Your app will be available at: `https://your-app.railway.app`

6. **Done!** Your app is live! 🎉

---

## 🎨 Option 2: Render

Render offers a good free tier with automatic deployments.

### Step 1: Push to GitHub

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/yourusername/insurance-portal.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Render

1. **Go to Render:**
   - Visit: https://render.com
   - Sign up / Login with GitHub

2. **Create New Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Select your insurance-portal repo

3. **Configure Service:**
   ```
   Name: insurance-portal
   Environment: Node
   Build Command: npm install
   Start Command: npm start
   Plan: Free
   ```

4. **Add Environment Variables:**
   Click "Advanced" → "Add Environment Variable"
   ```
   NODE_ENV=production
   PORT=3000
   SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
   SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

5. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment (5-10 minutes)
   - Your app will be at: `https://insurance-portal.onrender.com`

---

## ▲ Option 3: Vercel

Vercel is great for Node.js applications with serverless functions.

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Deploy

```bash
# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# ? Set up and deploy? Yes
# ? Which scope? Your account
# ? Link to existing project? No
# ? What's your project's name? insurance-portal
# ? In which directory is your code located? ./
```

### Step 3: Add Environment Variables

```bash
vercel env add SUPABASE_URL
# Enter: https://kteutayjbzmirzahxrsp.supabase.co

vercel env add SUPABASE_ANON_KEY
# Paste your anon key

vercel env add SUPABASE_SERVICE_ROLE_KEY
# Paste your service role key

vercel env add NODE_ENV
# Enter: production
```

### Step 4: Deploy to Production

```bash
vercel --prod
```

Your app will be at: `https://insurance-portal.vercel.app`

---

## 🔴 Option 4: Heroku

### Step 1: Install Heroku CLI

Download from: https://devcli.heroku.com/install

### Step 2: Login and Create App

```bash
# Login
heroku login

# Create app
heroku create insurance-portal-app

# Add buildpack
heroku buildpacks:set heroku/nodejs
```

### Step 3: Add Environment Variables

```bash
heroku config:set NODE_ENV=production
heroku config:set SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
heroku config:set SUPABASE_ANON_KEY=your-anon-key
heroku config:set SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Step 4: Deploy

```bash
# Initialize git (if not done)
git init
git add .
git commit -m "Initial commit"

# Deploy to Heroku
git push heroku main
```

Your app will be at: `https://insurance-portal-app.herokuapp.com`

---

## 📝 Post-Deployment Checklist

After deploying to any platform:

### 1. Update Supabase Webhooks

Go to Supabase Dashboard → Database → Webhooks

Update webhook URL to your production URL:
```
https://your-app.railway.app/api/webhooks/supabase
```

### 2. Test All Endpoints

```bash
# Replace with your actual URL
curl https://your-app.railway.app/api/health

# Test form submission
# Visit: https://your-app.railway.app
```

### 3. Update CORS Settings

If needed, update `server.js` to allow specific origins:

```javascript
app.use(cors({
    origin: 'https://your-domain.com',
    credentials: true
}));
```

### 4. Enable HTTPS

All platforms above provide HTTPS by default. Verify:
```
https://your-app-url.com
```

### 5. Set up Monitoring

Add monitoring service:
- Railway: Built-in metrics
- Render: Built-in metrics
- Vercel: Analytics dashboard
- Or use: New Relic, DataDog, Sentry

### 6. Configure Custom Domain (Optional)

#### Railway:
- Settings → Domains → Add Custom Domain
- Add CNAME record: `your-app.railway.app`

#### Render:
- Settings → Custom Domain → Add Domain
- Add CNAME record pointing to Render

#### Vercel:
```bash
vercel domains add yourdomain.com
```

---

## 🔧 Troubleshooting

### Port Issues

Most platforms set PORT automatically. Our server already handles this:
```javascript
const PORT = process.env.PORT || 3000;
```

### Environment Variables Not Loading

Verify dotenv is installed:
```bash
npm install dotenv
```

Ensure server.js loads it:
```javascript
require('dotenv').config();
```

### Database Connection Errors

1. Check environment variables are set
2. Verify Supabase URL is correct
3. Check Supabase project is active
4. Review platform logs

### Static Files Not Serving

Ensure `public` folder is in your repository:
```bash
git add public/
git commit -m "Add public folder"
git push
```

---

## 📊 Monitoring Your Deployment

### View Logs

**Railway:**
```bash
railway logs
```

**Render:**
- Dashboard → Logs tab

**Vercel:**
```bash
vercel logs
```

**Heroku:**
```bash
heroku logs --tail
```

### Check Metrics

All platforms provide:
- Request counts
- Response times
- Error rates
- Memory usage

Access via their respective dashboards.

---

## 🔐 Security Checklist

- [x] Environment variables secured
- [x] HTTPS enabled
- [x] CORS configured
- [x] Helmet.js security headers active
- [ ] Add rate limiting (recommended)
- [ ] Add authentication for admin endpoints
- [ ] Set up error monitoring
- [ ] Configure backup strategy

---

## 💰 Cost Comparison

| Platform | Free Tier | Cost After Free |
|----------|-----------|-----------------|
| Railway | 500 hours/month | $5/month per service |
| Render | 750 hours/month | $7/month |
| Vercel | Unlimited hobby | $20/month pro |
| Heroku | 550 hours/month | $7/month |

**Recommendation:** Start with Railway free tier!

---

## 🚀 Quick Deploy Command

For fastest deployment, use Railway:

```bash
# Install CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up

# Add environment variables via dashboard
# Done! 🎉
```

---

## 📞 Need Help?

- **Railway Docs:** https://docs.railway.app
- **Render Docs:** https://render.com/docs
- **Vercel Docs:** https://vercel.com/docs
- **Heroku Docs:** https://devcenter.heroku.com

---

## ✅ Deployment Complete!

Once deployed:

1. ✅ Test the application
2. ✅ Update README with live URL
3. ✅ Share with users
4. ✅ Monitor performance
5. ✅ Set up backups

**Your Insurance Portal is now live!** 🎉

---

**Last Updated:** January 2025
