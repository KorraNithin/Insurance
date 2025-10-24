# Insurance Portal

A comprehensive insurance public portal application with a user-friendly form submission system. Built with modern web standards and best practices.

## Features

- **15-Field Comprehensive Form**: Captures all essential information for insurance applications
- **Client-Side Validation**: Real-time form validation with user-friendly error messages
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **RESTful API**: Clean backend architecture with Express.js
- **Supabase Database**: Production-ready PostgreSQL database with Supabase
- **Data Persistence**: Secure cloud-based storage with automatic backups
- **Security**: Helmet.js integration for security headers + Row Level Security (RLS)
- **Modern UI**: Clean, professional interface with smooth animations

## Form Fields

1. Full Name
2. Email Address
3. Phone Number
4. Date of Birth
5. Gender
6. Street Address
7. City
8. State/Province
9. Postal Code
10. Policy Type (Auto, Home, Life, Health, Business)
11. Coverage Amount ($50K - $1M+)
12. Previous Insurance History
13. Desired Start Date
14. Additional Information
15. Terms and Conditions Agreement

## Project Structure

```
insurance-portal/
├── public/                 # Frontend files
│   ├── css/
│   │   └── styles.css     # Styling and responsive design
│   ├── js/
│   │   └── form-validation.js  # Client-side validation
│   └── index.html         # Main HTML form
├── src/                   # Backend source code
│   ├── controllers/
│   │   └── insuranceController.js  # Business logic with Supabase
│   ├── routes/
│   │   └── insuranceRoutes.js      # API routes
│   ├── models/
│   │   └── insuranceModel.js       # Data models
│   └── config/
│       └── database.js    # Supabase configuration
├── database/              # Database schemas
│   └── schema.sql        # Table creation script
├── server.js             # Main server file
├── package.json          # Dependencies and scripts
├── .env                  # Environment variables (your credentials)
├── .env.example          # Environment variables template
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Technology Stack

### Frontend
- HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript (ES6+)

### Backend
- Node.js
- Express.js
- Supabase (PostgreSQL Database)
- Helmet.js (Security)
- Morgan (Logging)
- CORS
- dotenv (Environment Variables)

### Database
- Supabase (PostgreSQL)
- Row Level Security (RLS)
- Automatic timestamps
- Optimized indexes

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Supabase account (free tier available at https://supabase.com)

## Installation

### 1. Database Setup (Supabase)

The project is already configured with Supabase credentials in the `.env` file. However, you need to ensure the database table exists.

**Option A: If the table doesn't exist yet**

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project
3. Click on "SQL Editor" in the left sidebar
4. Copy the contents of `database/schema.sql`
5. Paste it into the SQL Editor
6. Click "Run" to create the table

**Option B: If you need to verify the table**

Run this query in Supabase SQL Editor:
```sql
SELECT * FROM insurance_applications LIMIT 1;
```

If you see no errors, the table exists and is ready to use.

### 2. Application Setup

1. **Navigate to the project directory:**
   ```bash
   cd Insurance
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment variables are already configured:**
   The `.env` file has been created with your Supabase credentials:
   - SUPABASE_URL
   - SUPABASE_ANON_KEY
   - SUPABASE_SERVICE_ROLE_KEY

   You can modify other settings in `.env` if needed (PORT, NODE_ENV, etc.)

## Usage

### Development Mode

Start the server with auto-reload on file changes:

```bash
npm run dev
```

### Production Mode

Start the server in production mode:

```bash
npm start
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Public Endpoints

- **POST** `/api/insurance/submit`
  - Submit a new insurance application
  - Request body: JSON with all form fields
  - Response: Application ID and confirmation

- **GET** `/api/health`
  - Health check endpoint
  - Response: Server status and timestamp

### Admin Endpoints

(Should be protected with authentication in production)

- **GET** `/api/insurance/applications`
  - Get all applications
  - Response: Array of all submitted applications

- **GET** `/api/insurance/applications/:id`
  - Get specific application by ID
  - Response: Single application object

- **GET** `/api/insurance/statistics`
  - Get application statistics
  - Response: Statistics grouped by status and policy type

## Form Validation

The application includes comprehensive validation:

### Client-Side (JavaScript)
- Real-time field validation
- Pattern matching for email, phone, etc.
- Age verification (18+ required)
- Date validation (start date must be today or future)
- Custom error messages
- Visual feedback for errors

### Server-Side (Node.js)
- Duplicate validation logic
- Data sanitization
- Model-level validation
- Type checking
- Required field enforcement

## Code Standards

This project follows modern coding standards:

- **ES6+ JavaScript**: Modern syntax and features
- **Modular Architecture**: Separation of concerns (MVC pattern)
- **RESTful API Design**: Standard HTTP methods and status codes
- **Error Handling**: Comprehensive error handling and logging
- **Security Best Practices**: Helmet.js, input validation, CORS
- **Code Documentation**: JSDoc comments throughout
- **Consistent Naming**: camelCase for variables, PascalCase for classes
- **DRY Principle**: Reusable functions and components

## Security Features

- Helmet.js for security headers
- Content Security Policy (CSP)
- Input validation and sanitization (client-side and server-side)
- CORS configuration
- Error message sanitization (no stack traces in production)
- Environment-based configuration
- Supabase Row Level Security (RLS)
- Service role key for backend operations
- Secure credential management with dotenv

## Data Storage

Uses **Supabase PostgreSQL** database for secure, scalable cloud storage. Each submission includes:

- Unique application ID (e.g., `INS-1234567890-ABC123XYZ`)
- All form data (15 fields)
- Submission timestamp
- Application status (pending/approved/rejected)
- Automatic created_at and updated_at timestamps
- Metadata

### Database Features

- **Supabase PostgreSQL**: Production-grade cloud database
- **Row Level Security**: Secure access control policies
- **Automatic Backups**: Managed by Supabase
- **Optimized Indexes**: Fast queries on email, status, policy type
- **Triggers**: Auto-update timestamps
- **Statistics View**: Pre-built analytics view

### Database Schema

The table `insurance_applications` includes:
- Primary key with auto-increment
- Indexed columns for performance
- NOT NULL constraints for required fields
- Timestamp tracking with timezone support
- Boolean field for terms acceptance

See `database/schema.sql` for the complete schema.

## Customization

### Styling
- Modify `public/css/styles.css`
- CSS variables in `:root` for easy theme customization
- Responsive breakpoints at 768px and 480px

### Form Fields
- Add/remove fields in `public/index.html`
- Update validation rules in `public/js/form-validation.js`
- Update model in `src/models/insuranceModel.js`

### Business Logic
- Modify controllers in `src/controllers/insuranceController.js`
- Add new routes in `src/routes/insuranceRoutes.js`

## Testing

To test the application:

1. **Ensure database table exists** (run the SQL schema if needed)
2. **Start the server:**
   ```bash
   npm start
   ```
   You should see:
   ```
   Initializing Supabase connection...
   ✓ Supabase database connection successful
   Found X existing applications in database
   ```

3. **Open browser:** `http://localhost:3000`

4. **Fill out the form with test data:**
   - Full Name: John Doe
   - Email: john.doe@example.com
   - Phone: 123-456-7890
   - Date of Birth: 1990-01-01
   - Fill in all other required fields

5. **Submit and verify success message**

6. **Check data in Supabase:**
   - Go to Supabase Dashboard
   - Click "Table Editor"
   - Select `insurance_applications`
   - View your submitted data

7. **Test API endpoints:**
   - All applications: `http://localhost:3000/api/insurance/applications`
   - Statistics: `http://localhost:3000/api/insurance/statistics`
   - Health check: `http://localhost:3000/api/health`

## Production Deployment

Before deploying to production:

1. **Set environment to production:**
   ```bash
   NODE_ENV=production
   ```

2. **Database is already configured** with Supabase (production-ready)

3. **Secure your environment variables:**
   - Never commit `.env` to version control
   - Use platform-specific secret management (Heroku Config Vars, Vercel Environment Variables, etc.)

4. **Add authentication for admin endpoints:**
   - Implement JWT or session-based auth
   - Protect `/api/insurance/applications`, `/api/insurance/statistics`

5. **Configure rate limiting:**
   - Install: `npm install express-rate-limit`
   - Add to server.js

6. **Set up monitoring:**
   - Application monitoring (New Relic, DataDog)
   - Database monitoring (Supabase built-in)
   - Error tracking (Sentry)

7. **Use a process manager:**
   - PM2 (recommended)
   - Docker
   - Platform-specific (Vercel, Heroku, Railway)

### Example PM2 Deployment

```bash
npm install -g pm2
pm2 start server.js --name insurance-portal
pm2 save
pm2 startup
```

## Managing Data in Supabase

### View All Applications

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click "Table Editor" in the left sidebar
4. Select `insurance_applications` table
5. View, filter, and search applications

### Run Custom Queries

Use the SQL Editor to run custom queries:

```sql
-- Get all pending applications
SELECT * FROM insurance_applications WHERE status = 'pending';

-- Count applications by policy type
SELECT policy_type, COUNT(*) as count
FROM insurance_applications
GROUP BY policy_type;

-- Get applications from last 7 days
SELECT * FROM insurance_applications
WHERE submitted_at >= NOW() - INTERVAL '7 days'
ORDER BY submitted_at DESC;
```

### View Statistics

Access the pre-built statistics view:
```sql
SELECT * FROM insurance_statistics;
```

### Update Application Status

```sql
UPDATE insurance_applications
SET status = 'approved'
WHERE application_id = 'INS-XXXXX-XXXXX';
```

## Future Enhancements

- [ ] Email notifications to applicants
- [ ] File upload for supporting documents
- [ ] Payment integration
- [ ] Admin dashboard with authentication
- [ ] Real-time application status tracking portal
- [ ] Multi-language support (i18n)
- [x] Supabase database integration
- [ ] User authentication with Supabase Auth
- [ ] Advanced analytics and reporting
- [ ] PDF generation for applications
- [ ] SMS notifications
- [ ] Application approval workflow

## Troubleshooting

### Database Connection Errors

If you see "Database connection failed":
```bash
# Check your .env file has correct credentials
# Verify Supabase project is active
# Check if table exists in Supabase
```

### Table Does Not Exist Error

Run the schema script:
1. Open Supabase SQL Editor
2. Copy content from `database/schema.sql`
3. Execute the script

### Port Already in Use
```bash
# Change port in .env file or:
PORT=3001 npm start
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Form Not Submitting
- Check browser console for errors
- Verify server is running and connected to database
- Check network tab in DevTools
- Ensure all required fields are filled
- Check server logs for database errors

## Support

For issues or questions, please check:
- Console logs (browser and server)
- API responses in Network tab
- Server logs for backend errors
- Supabase logs and monitoring
- Database connection status

### Useful Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Node.js Documentation](https://nodejs.org/en/docs/)

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please follow the existing code style and add tests for new features.

---

**Built with:**
- Node.js & Express.js
- Supabase (PostgreSQL)
- Vanilla JavaScript
- Modern CSS3

**Database:** Supabase Cloud PostgreSQL
**Version:** 1.0.0
**Last Updated:** 2025
