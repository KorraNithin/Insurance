# 🚀 Deploy Your Insurance Portal NOW!

Follow these steps to deploy in 5 minutes:

---

## ⚡ FASTEST METHOD: Railway (Recommended)

### Step 1: Go to Railway
Visit: **https://railway.app**

### Step 2: Sign Up
- Click "Start a New Project"
- Sign in with GitHub (or Email)

### Step 3: Deploy Options

#### Option A: Deploy from GitHub (If you have the code on GitHub)
1. Click "Deploy from GitHub repo"
2. Authorize Railway
3. Select your repository
4. Click "Deploy Now"

#### Option B: Deploy from Local (Easiest!)
1. Open terminal in your project folder:
   ```bash
   cd C:\Users\Nithin\OneDrive\Desktop\Insurance
   ```

2. Install Railway CLI:
   ```bash
   npm install -g @railway/cli
   ```

3. Login to Railway:
   ```bash
   railway login
   ```
   (A browser window will open - click "Authorize")

4. Initialize project:
   ```bash
   railway init
   ```
   - Give it a name: `insurance-portal`

5. Deploy:
   ```bash
   railway up
   ```
   Wait 2-3 minutes...

### Step 4: Add Environment Variables

1. Go to Railway dashboard: https://railway.app/dashboard
2. Click on your project
3. Click "Variables" tab
4. Add these ONE BY ONE:

```
NODE_ENV=production
```
```
SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
```
```
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0ZXV0YXlqYnptaXJ6YWh4cnNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MDc3MTMsImV4cCI6MjA3NjI4MzcxM30.2-U_qkNwMmHomoKtI1qGwVMCkdutTfMYzxGmIxmnePE
```
```
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt0ZXV0YXlqYnptaXJ6YWh4cnNwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MDcwNzcxMywiZXhwIjoyMDc2MjgzNzEzfQ.bv-1aMKUovvGltLbH9a0lk_tLFKjCvVzJ7cYpXe4f8I
```

5. Click "Deploy" (it will redeploy automatically)

### Step 5: Get Your URL

1. In Railway dashboard, click "Settings"
2. Scroll to "Domains"
3. Click "Generate Domain"
4. Your app is now live at: `https://your-app.railway.app`

### Step 6: Test Your App

Visit your URL and fill out the form!

---

## ✅ You're Done!

Your Insurance Portal is now live at:
```
https://your-app-name.railway.app
```

### What to do next:

1. **Test the form:**
   - Visit your live URL
   - Fill out and submit the form
   - Check Supabase to see the data!

2. **Update Supabase Webhook (Optional):**
   - Go to Supabase Dashboard
   - Database → Webhooks
   - Update URL to: `https://your-app.railway.app/api/webhooks/supabase`

3. **Share your app:**
   - Send the URL to users
   - Start collecting applications!

---

## 🆘 Having Issues?

### App not loading?
- Check Railway logs: Click "Deployments" → View logs
- Verify all environment variables are set
- Check database table exists in Supabase

### Database errors?
- Run the schema script in Supabase SQL Editor
- File: `database/drop_and_recreate.sql`

### Need help?
- Check: `DEPLOYMENT.md` for detailed guide
- Railway support: https://railway.app/help

---

## 💡 Alternative: Quick Deploy to Render

If Railway doesn't work:

1. Go to: **https://render.com**
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Connect repository or select existing
5. Settings:
   - Build: `npm install`
   - Start: `npm start`
6. Add same environment variables as above
7. Click "Create Web Service"
8. Done!

---

## 📱 Your Live URLs

After deployment:

```
Application:  https://your-app.railway.app
API:          https://your-app.railway.app/api/health
Submit Form:  https://your-app.railway.app/api/insurance/submit
Statistics:   https://your-app.railway.app/api/insurance/statistics
```

---

**Deployment Time: 5-10 minutes**
**Cost: FREE (Railway free tier)**

🎉 **Congratulations! Your app is live!** 🎉
