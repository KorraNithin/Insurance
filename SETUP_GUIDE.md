# Quick Setup Guide

This guide will help you get your insurance portal up and running in minutes.

## Prerequisites Check

- [x] Node.js installed (v14+)
- [x] npm installed (v6+)
- [ ] Supabase table created

## Step 1: Create Database Table in Supabase

1. **Open Supabase Dashboard:**
   - Go to https://supabase.com/dashboard
   - Login to your account
   - Select your project (kteutayjbzmirzahxrsp)

2. **Create the Table:**
   - Click "SQL Editor" in the left sidebar
   - Open the file `database/schema.sql` from this project
   - Copy all the SQL code
   - Paste it into the Supabase SQL Editor
   - Click "Run" button
   - Wait for success message

3. **Verify Table Creation:**
   - Click "Table Editor" in the left sidebar
   - You should see `insurance_applications` table
   - Click on it to view the structure

## Step 2: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install:
- express
- @supabase/supabase-js
- dotenv
- cors
- helmet
- morgan

## Step 3: Verify Environment Variables

Your `.env` file is already configured with:
```
SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

These credentials are ready to use!

## Step 4: Start the Server

Run the development server:

```bash
npm start
```

Or for auto-reload during development:

```bash
npm run dev
```

You should see:
```
==================================================
Insurance Portal Server
==================================================
Environment: development
Server running on: http://localhost:3000
API Health Check: http://localhost:3000/api/health
==================================================
Initializing Supabase connection...
✓ Supabase database connection successful
Found 0 existing applications in database
```

## Step 5: Test the Application

1. **Open your browser:**
   ```
   http://localhost:3000
   ```

2. **Fill out the form with test data:**
   - Full Name: Test User
   - Email: test@example.com
   - Phone: 123-456-7890
   - Date of Birth: 1990-01-01
   - Gender: Select any
   - Address: 123 Test St
   - City: Test City
   - State: Test State
   - Postal Code: 12345
   - Policy Type: Select any
   - Coverage Amount: Select any
   - Previous Insurance: Yes or No
   - Start Date: Today or future date
   - Check the terms box

3. **Submit the form**

4. **Verify in Supabase:**
   - Go back to Supabase Dashboard
   - Click "Table Editor"
   - Select `insurance_applications`
   - You should see your test submission!

## Step 6: Test API Endpoints

Open these URLs in your browser or use Postman:

- **Health Check:**
  ```
  http://localhost:3000/api/health
  ```

- **View All Applications:**
  ```
  http://localhost:3000/api/insurance/applications
  ```

- **View Statistics:**
  ```
  http://localhost:3000/api/insurance/statistics
  ```

## Common Issues

### Issue: "Database connection failed"

**Solution:**
- Check your `.env` file exists
- Verify credentials are correct
- Ensure Supabase project is active

### Issue: "Table does not exist"

**Solution:**
- Run the SQL schema from Step 1 again
- Verify table name is `insurance_applications`

### Issue: Port 3000 already in use

**Solution:**
Edit `.env` file and change:
```
PORT=3001
```

## Next Steps

Your insurance portal is now running! Here's what you can do next:

1. **Customize the form:**
   - Edit `public/index.html` for form fields
   - Edit `public/css/styles.css` for styling

2. **Add email notifications:**
   - Install nodemailer
   - Configure email service
   - Add to controller

3. **Deploy to production:**
   - Choose a platform (Vercel, Heroku, Railway)
   - Set environment variables
   - Deploy!

4. **Add admin dashboard:**
   - Create admin routes
   - Add authentication
   - Build UI to view applications

## Support

If you encounter any issues:

1. Check the server console for error messages
2. Check browser console (F12) for client-side errors
3. Verify Supabase connection in dashboard
4. Review the detailed README.md

---

Happy coding! Your insurance portal is ready to accept applications.
