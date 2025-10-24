# Fix: Column "application_id" Does Not Exist Error

This error occurs because a table named `insurance_applications` already exists in your Supabase database with a different structure.

## Solution: Drop and Recreate the Table

Follow these steps to fix the issue:

### Step 1: Backup Existing Data (If Needed)

If you have important data in the existing table:

1. Go to Supabase Dashboard → Table Editor
2. Select the `insurance_applications` table
3. Export as CSV if needed

### Step 2: Drop and Recreate Table

1. **Open Supabase SQL Editor:**
   - Go to https://supabase.com/dashboard
   - Select your project
   - Click "SQL Editor" in the left sidebar

2. **Run the Drop and Recreate Script:**
   - Open the file `database/drop_and_recreate.sql`
   - Copy ALL the SQL code
   - Paste it into the Supabase SQL Editor
   - Click "Run"
   - Wait for success messages

3. **Verify Success:**
   You should see messages like:
   ```
   ✓ Insurance applications table created successfully!
   ✓ All indexes created
   ✓ Row Level Security enabled
   ✓ Statistics view created
   ```

### Step 3: Verify Table Structure

1. Click "Table Editor" in the left sidebar
2. You should see `insurance_applications` table
3. Click on it to view the columns
4. Verify these columns exist:
   - id
   - application_id
   - full_name
   - email
   - phone
   - date_of_birth
   - gender
   - address
   - city
   - state
   - postal_code
   - policy_type
   - coverage_amount
   - previous_insurance
   - start_date
   - additional_info
   - terms_accepted
   - status
   - submitted_at
   - created_at
   - updated_at

### Step 4: Test the Application

1. Start your server:
   ```bash
   npm start
   ```

2. You should see:
   ```
   Initializing Supabase connection...
   ✓ Supabase database connection successful
   Found 0 existing applications in database
   ```

3. Open http://localhost:3000 and submit a test form

4. Check Supabase Table Editor to see your data!

## Alternative: Check Existing Table First

If you're not sure what exists, run this query first:

```sql
-- Copy and paste this in Supabase SQL Editor
SELECT
    column_name,
    data_type,
    is_nullable
FROM information_schema.columns
WHERE table_name = 'insurance_applications'
ORDER BY ordinal_position;
```

This will show you the current table structure.

## What This Script Does

The `drop_and_recreate.sql` script will:

1. ✓ Drop existing table and all related objects
2. ✓ Create fresh table with correct structure
3. ✓ Add all required columns
4. ✓ Create indexes for performance
5. ✓ Set up Row Level Security
6. ✓ Create triggers for auto-updates
7. ✓ Create statistics view

## Need Help?

If you still see errors:

1. Copy the exact error message
2. Check if your Supabase project is active
3. Verify you have proper permissions
4. Try refreshing the Supabase dashboard

---

After running the script, your database will be ready to use!
