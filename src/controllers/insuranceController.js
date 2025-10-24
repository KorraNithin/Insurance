/**
 * Insurance Application Controller
 * Handles business logic for insurance applications with Supabase
 */

const InsuranceApplication = require('../models/insuranceModel');
const { supabase, TABLES, testConnection } = require('../config/database');

/**
 * Initialize database connection
 */
async function initializeStorage() {
    try {
        console.log('Initializing Supabase connection...');
        const isConnected = await testConnection();

        if (!isConnected) {
            console.error('Failed to connect to Supabase database');
            throw new Error('Database connection failed');
        }

        // Get count of existing applications
        const { count, error } = await supabase
            .from(TABLES.APPLICATIONS)
            .select('*', { count: 'exact', head: true });

        if (error) {
            console.error('Error checking applications:', error.message);
        } else {
            console.log(`Found ${count || 0} existing applications in database`);
        }
    } catch (error) {
        console.error('Error initializing storage:', error.message);
        throw error;
    }
}

/**
 * Submit a new insurance application
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function submitApplication(req, res) {
    try {
        // Create new application instance
        const application = new InsuranceApplication(req.body);

        // Validate application
        const validation = application.validate();

        if (!validation.isValid) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validation.errors
            });
        }

        // Convert to object for database storage
        const applicationData = application.toObject();

        // Insert into Supabase
        const { data, error } = await supabase
            .from(TABLES.APPLICATIONS)
            .insert([{
                application_id: applicationData.id,
                full_name: applicationData.fullName,
                email: applicationData.email,
                phone: applicationData.phone,
                date_of_birth: applicationData.dob,
                gender: applicationData.gender,
                address: applicationData.address,
                city: applicationData.city,
                state: applicationData.state,
                postal_code: applicationData.postalCode,
                policy_type: applicationData.policyType,
                coverage_amount: applicationData.coverageAmount,
                previous_insurance: applicationData.previousInsurance,
                start_date: applicationData.startDate,
                additional_info: applicationData.additionalInfo,
                terms_accepted: applicationData.terms === 'on',
                status: applicationData.status,
                submitted_at: applicationData.submittedAt
            }])
            .select();

        if (error) {
            console.error('Supabase insert error:', error);
            throw new Error(`Database error: ${error.message}`);
        }

        // Log submission
        console.log(`New application submitted: ${application.id}`);
        console.log(`Applicant: ${application.fullName}`);
        console.log(`Policy Type: ${application.policyType}`);

        // Send success response
        res.status(201).json({
            success: true,
            message: 'Insurance application submitted successfully',
            data: {
                applicationId: application.id,
                submittedAt: application.submittedAt,
                status: application.status
            }
        });

        // In a real application, you would:
        // - Send confirmation email to applicant
        // - Notify insurance agents
        // - Trigger workflow processes
        // - Generate application documents

    } catch (error) {
        console.error('Error submitting application:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while processing your application',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

/**
 * Get all applications (admin function)
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function getAllApplications(req, res) {
    try {
        // In production, add authentication and authorization
        const { data, error, count } = await supabase
            .from(TABLES.APPLICATIONS)
            .select('*', { count: 'exact' })
            .order('submitted_at', { ascending: false });

        if (error) {
            throw new Error(`Database error: ${error.message}`);
        }

        // Transform data back to camelCase for consistency
        const applications = data.map(app => ({
            id: app.application_id,
            fullName: app.full_name,
            email: app.email,
            phone: app.phone,
            dob: app.date_of_birth,
            gender: app.gender,
            address: app.address,
            city: app.city,
            state: app.state,
            postalCode: app.postal_code,
            policyType: app.policy_type,
            coverageAmount: app.coverage_amount,
            previousInsurance: app.previous_insurance,
            startDate: app.start_date,
            additionalInfo: app.additional_info,
            terms: app.terms_accepted ? 'on' : 'off',
            status: app.status,
            submittedAt: app.submitted_at
        }));

        res.status(200).json({
            success: true,
            count: count || 0,
            data: applications
        });
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while fetching applications',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

/**
 * Get application by ID
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function getApplicationById(req, res) {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from(TABLES.APPLICATIONS)
            .select('*')
            .eq('application_id', id)
            .single();

        if (error) {
            if (error.code === 'PGRST116') {
                return res.status(404).json({
                    success: false,
                    message: 'Application not found'
                });
            }
            throw new Error(`Database error: ${error.message}`);
        }

        // Transform data back to camelCase
        const application = {
            id: data.application_id,
            fullName: data.full_name,
            email: data.email,
            phone: data.phone,
            dob: data.date_of_birth,
            gender: data.gender,
            address: data.address,
            city: data.city,
            state: data.state,
            postalCode: data.postal_code,
            policyType: data.policy_type,
            coverageAmount: data.coverage_amount,
            previousInsurance: data.previous_insurance,
            startDate: data.start_date,
            additionalInfo: data.additional_info,
            terms: data.terms_accepted ? 'on' : 'off',
            status: data.status,
            submittedAt: data.submitted_at
        };

        res.status(200).json({
            success: true,
            data: application
        });
    } catch (error) {
        console.error('Error fetching application:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while fetching the application',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

/**
 * Get application statistics
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
async function getStatistics(req, res) {
    try {
        // Get all applications for statistics
        const { data, error } = await supabase
            .from(TABLES.APPLICATIONS)
            .select('status, policy_type');

        if (error) {
            throw new Error(`Database error: ${error.message}`);
        }

        const stats = {
            total: data.length,
            byStatus: {
                pending: data.filter(app => app.status === 'pending').length,
                approved: data.filter(app => app.status === 'approved').length,
                rejected: data.filter(app => app.status === 'rejected').length
            },
            byPolicyType: {}
        };

        // Count by policy type
        data.forEach(app => {
            if (!stats.byPolicyType[app.policy_type]) {
                stats.byPolicyType[app.policy_type] = 0;
            }
            stats.byPolicyType[app.policy_type]++;
        });

        res.status(200).json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error('Error generating statistics:', error);
        res.status(500).json({
            success: false,
            message: 'An error occurred while generating statistics',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
}

module.exports = {
    initializeStorage,
    submitApplication,
    getAllApplications,
    getApplicationById,
    getStatistics
};
