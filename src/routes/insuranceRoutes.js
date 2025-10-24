/**
 * Insurance Application Routes
 * Defines API endpoints for insurance applications
 */

const express = require('express');
const router = express.Router();
const insuranceController = require('../controllers/insuranceController');

/**
 * @route   POST /api/insurance/submit
 * @desc    Submit a new insurance application
 * @access  Public
 */
router.post('/submit', insuranceController.submitApplication);

/**
 * @route   GET /api/insurance/applications
 * @desc    Get all applications (admin only in production)
 * @access  Public (should be protected in production)
 */
router.get('/applications', insuranceController.getAllApplications);

/**
 * @route   GET /api/insurance/applications/:id
 * @desc    Get application by ID
 * @access  Public (should be protected in production)
 */
router.get('/applications/:id', insuranceController.getApplicationById);

/**
 * @route   GET /api/insurance/statistics
 * @desc    Get application statistics
 * @access  Public (should be protected in production)
 */
router.get('/statistics', insuranceController.getStatistics);

module.exports = router;
