/**
 * Database Configuration
 * Supabase database connection and client initialization
 */

require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

// Supabase configuration
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

// Validate required environment variables
if (!supabaseUrl || !supabaseKey) {
    console.error('ERROR: Missing Supabase configuration!');
    console.error('Please ensure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in your .env file');
    process.exit(1);
}

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        autoRefreshToken: true,
        persistSession: false
    }
});

// Table name configuration
const TABLES = {
    APPLICATIONS: 'insurance_applications'
};

/**
 * Test database connection
 */
async function testConnection() {
    try {
        const { data, error } = await supabase
            .from(TABLES.APPLICATIONS)
            .select('count')
            .limit(1);

        if (error) {
            console.error('Database connection test failed:', error.message);
            return false;
        }

        console.log('✓ Supabase database connection successful');
        return true;
    } catch (error) {
        console.error('Database connection error:', error.message);
        return false;
    }
}

module.exports = {
    supabase,
    TABLES,
    testConnection
};
