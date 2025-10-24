/**
 * Insurance Application Model
 * Represents the data structure for insurance applications
 */

class InsuranceApplication {
    constructor(data) {
        this.id = this.generateId();
        this.fullName = data.fullName;
        this.email = data.email;
        this.phone = data.phone;
        this.dob = data.dob;
        this.gender = data.gender;
        this.address = data.address;
        this.city = data.city;
        this.state = data.state;
        this.postalCode = data.postalCode;
        this.policyType = data.policyType;
        this.coverageAmount = data.coverageAmount;
        this.previousInsurance = data.previousInsurance;
        this.startDate = data.startDate;
        this.additionalInfo = data.additionalInfo || '';
        this.terms = data.terms;
        this.status = 'pending'; // pending, approved, rejected
        this.submittedAt = new Date().toISOString();
    }

    /**
     * Generate unique application ID
     * @returns {string} Unique ID
     */
    generateId() {
        return `INS-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    }

    /**
     * Validate the application data
     * @returns {Object} Validation result
     */
    validate() {
        const errors = [];

        // Required field validations
        if (!this.fullName || this.fullName.length < 2) {
            errors.push({ field: 'fullName', message: 'Full name is required and must be at least 2 characters' });
        }

        if (!this.email || !this.isValidEmail(this.email)) {
            errors.push({ field: 'email', message: 'Valid email address is required' });
        }

        if (!this.phone || this.phone.length < 10) {
            errors.push({ field: 'phone', message: 'Valid phone number is required' });
        }

        if (!this.dob) {
            errors.push({ field: 'dob', message: 'Date of birth is required' });
        } else if (!this.isValidAge(this.dob)) {
            errors.push({ field: 'dob', message: 'Applicant must be at least 18 years old' });
        }

        if (!this.gender) {
            errors.push({ field: 'gender', message: 'Gender is required' });
        }

        if (!this.address || this.address.length < 5) {
            errors.push({ field: 'address', message: 'Valid address is required' });
        }

        if (!this.city || this.city.length < 2) {
            errors.push({ field: 'city', message: 'Valid city is required' });
        }

        if (!this.state || this.state.length < 2) {
            errors.push({ field: 'state', message: 'Valid state/province is required' });
        }

        if (!this.postalCode || this.postalCode.length < 3) {
            errors.push({ field: 'postalCode', message: 'Valid postal code is required' });
        }

        if (!this.policyType) {
            errors.push({ field: 'policyType', message: 'Policy type is required' });
        }

        if (!this.coverageAmount) {
            errors.push({ field: 'coverageAmount', message: 'Coverage amount is required' });
        }

        if (!this.previousInsurance) {
            errors.push({ field: 'previousInsurance', message: 'Previous insurance information is required' });
        }

        if (!this.startDate) {
            errors.push({ field: 'startDate', message: 'Start date is required' });
        } else if (!this.isValidStartDate(this.startDate)) {
            errors.push({ field: 'startDate', message: 'Start date must be today or in the future' });
        }

        if (!this.terms || this.terms !== 'on') {
            errors.push({ field: 'terms', message: 'You must agree to the terms and conditions' });
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    /**
     * Check if email is valid
     * @param {string} email
     * @returns {boolean}
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Check if applicant is at least 18 years old
     * @param {string} dob
     * @returns {boolean}
     */
    isValidAge(dob) {
        const birthDate = new Date(dob);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            return age - 1 >= 18;
        }

        return age >= 18;
    }

    /**
     * Check if start date is valid (today or future)
     * @param {string} startDate
     * @returns {boolean}
     */
    isValidStartDate(startDate) {
        const start = new Date(startDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        start.setHours(0, 0, 0, 0);

        return start >= today;
    }

    /**
     * Convert to plain object for storage
     * @returns {Object}
     */
    toObject() {
        return {
            id: this.id,
            fullName: this.fullName,
            email: this.email,
            phone: this.phone,
            dob: this.dob,
            gender: this.gender,
            address: this.address,
            city: this.city,
            state: this.state,
            postalCode: this.postalCode,
            policyType: this.policyType,
            coverageAmount: this.coverageAmount,
            previousInsurance: this.previousInsurance,
            startDate: this.startDate,
            additionalInfo: this.additionalInfo,
            terms: this.terms,
            status: this.status,
            submittedAt: this.submittedAt
        };
    }
}

module.exports = InsuranceApplication;
