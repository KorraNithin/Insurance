-- Check if table exists and view its structure
-- Run this first to see what currently exists in your database

-- Check if table exists
SELECT EXISTS (
    SELECT FROM information_schema.tables
    WHERE table_schema = 'public'
    AND table_name = 'insurance_applications'
) as table_exists;

-- If table exists, show its columns
SELECT
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'insurance_applications'
ORDER BY ordinal_position;

-- Show all tables in your database
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
