# Webhook Configuration

This document describes all webhook endpoints and configurations for the Insurance Portal.

---

## What are Webhooks?

Webhooks allow external systems to notify your application when events occur. Instead of constantly polling for changes, webhooks push updates to your server in real-time.

---

## Webhook Endpoints

### 1. Application Status Update Webhook

**Endpoint:** `/api/webhooks/application-status`

**Method:** POST

**URL (Local):** `http://localhost:3000/api/webhooks/application-status`

**URL (Production):** `https://your-domain.com/api/webhooks/application-status`

**Description:** Receives status updates for insurance applications from external systems (e.g., underwriting systems, payment processors)

**Request Body:**
```json
{
  "applicationId": "INS-1234567890-ABC123XYZ",
  "status": "approved",
  "timestamp": "2025-01-16T12:00:00.000Z",
  "notes": "Application approved by underwriter",
  "updatedBy": "system@insurance.com"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Status updated successfully",
  "applicationId": "INS-1234567890-ABC123XYZ"
}
```

---

### 2. Supabase Database Webhook

**Endpoint:** `/api/webhooks/supabase`

**Method:** POST

**URL (Local):** `http://localhost:3000/api/webhooks/supabase`

**URL (Production):** `https://your-domain.com/api/webhooks/supabase`

**Description:** Receives events from Supabase when database changes occur

**Supabase Events:**
- `INSERT` - New application submitted
- `UPDATE` - Application status changed
- `DELETE` - Application deleted

**Request Body (Example - INSERT):**
```json
{
  "type": "INSERT",
  "table": "insurance_applications",
  "schema": "public",
  "record": {
    "id": 123,
    "application_id": "INS-1234567890-ABC123XYZ",
    "full_name": "John Doe",
    "email": "john.doe@example.com",
    "status": "pending"
  },
  "old_record": null
}
```

**Request Body (Example - UPDATE):**
```json
{
  "type": "UPDATE",
  "table": "insurance_applications",
  "schema": "public",
  "record": {
    "id": 123,
    "application_id": "INS-1234567890-ABC123XYZ",
    "status": "approved"
  },
  "old_record": {
    "id": 123,
    "application_id": "INS-1234567890-ABC123XYZ",
    "status": "pending"
  }
}
```

---

### 3. Payment Confirmation Webhook

**Endpoint:** `/api/webhooks/payment`

**Method:** POST

**URL (Local):** `http://localhost:3000/api/webhooks/payment`

**URL (Production):** `https://your-domain.com/api/webhooks/payment`

**Description:** Receives payment confirmation from payment processors (Stripe, PayPal, etc.)

**Request Body:**
```json
{
  "event": "payment.succeeded",
  "applicationId": "INS-1234567890-ABC123XYZ",
  "amount": 150.00,
  "currency": "USD",
  "paymentId": "pay_123456789",
  "timestamp": "2025-01-16T12:00:00.000Z"
}
```

---

## Setting Up Webhooks

### For Supabase Database Webhooks

1. **Go to Supabase Dashboard**
   - Navigate to Database → Webhooks

2. **Create New Webhook**
   - Name: "Insurance Application Events"
   - Table: `insurance_applications`
   - Events: Check `INSERT`, `UPDATE`
   - Type: HTTP Request
   - Method: POST
   - URL: `https://your-domain.com/api/webhooks/supabase`
   - Headers:
     ```
     Content-Type: application/json
     Authorization: Bearer YOUR_WEBHOOK_SECRET
     ```

3. **Save and Enable**

---

## Webhook Security

### 1. Signature Verification

All webhooks should include a signature header for verification:

```
X-Webhook-Signature: sha256=<signature>
```

Verify the signature in your webhook handler:

```javascript
const crypto = require('crypto');

function verifyWebhookSignature(payload, signature, secret) {
    const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest('hex');

    return signature === `sha256=${expectedSignature}`;
}
```

### 2. Webhook Secret

Store webhook secrets in environment variables:

```env
WEBHOOK_SECRET=your-secure-random-string
SUPABASE_WEBHOOK_SECRET=another-secure-string
```

### 3. IP Whitelisting

For production, whitelist specific IP addresses:

```javascript
const allowedIPs = [
    '123.456.789.0',  // Supabase IP
    '98.76.54.321'    // Payment processor IP
];
```

---

## Webhook Implementation

Create a webhook routes file:

**File:** `src/routes/webhookRoutes.js`

```javascript
const express = require('express');
const router = express.Router();

// Application status webhook
router.post('/application-status', async (req, res) => {
    try {
        const { applicationId, status, notes } = req.body;

        // Verify signature (implement signature verification)

        // Update application in database
        // Send notifications

        res.status(200).json({
            success: true,
            message: 'Status updated successfully',
            applicationId
        });
    } catch (error) {
        console.error('Webhook error:', error);
        res.status(500).json({
            success: false,
            message: 'Webhook processing failed'
        });
    }
});

// Supabase webhook
router.post('/supabase', async (req, res) => {
    try {
        const { type, table, record } = req.body;

        if (type === 'INSERT') {
            // New application - send email notification
            console.log('New application:', record.application_id);
        } else if (type === 'UPDATE') {
            // Application updated - send status update email
            console.log('Application updated:', record.application_id);
        }

        res.status(200).json({ success: true });
    } catch (error) {
        console.error('Webhook error:', error);
        res.status(500).json({ success: false });
    }
});

module.exports = router;
```

**Add to server.js:**

```javascript
const webhookRoutes = require('./src/routes/webhookRoutes');
app.use('/api/webhooks', webhookRoutes);
```

---

## Testing Webhooks Locally

### Using ngrok

1. **Install ngrok:**
   ```bash
   npm install -g ngrok
   ```

2. **Start your local server:**
   ```bash
   npm start
   ```

3. **Create tunnel:**
   ```bash
   ngrok http 3000
   ```

4. **Use the ngrok URL:**
   ```
   https://abc123.ngrok.io/api/webhooks/supabase
   ```

### Using cURL

Test webhook endpoints locally:

```bash
# Test application status webhook
curl -X POST http://localhost:3000/api/webhooks/application-status \
  -H "Content-Type: application/json" \
  -d '{
    "applicationId": "INS-1234567890-ABC123XYZ",
    "status": "approved",
    "timestamp": "2025-01-16T12:00:00.000Z",
    "notes": "Test webhook"
  }'

# Test Supabase webhook
curl -X POST http://localhost:3000/api/webhooks/supabase \
  -H "Content-Type: application/json" \
  -d '{
    "type": "INSERT",
    "table": "insurance_applications",
    "record": {
      "application_id": "INS-TEST-123",
      "status": "pending"
    }
  }'
```

---

## Webhook Event Types

### Application Events
- `application.submitted` - New application submitted
- `application.approved` - Application approved
- `application.rejected` - Application rejected
- `application.pending_review` - Application needs review
- `application.updated` - Application details updated

### Payment Events
- `payment.succeeded` - Payment completed successfully
- `payment.failed` - Payment failed
- `payment.refunded` - Payment refunded

### Document Events
- `document.uploaded` - Document uploaded
- `document.verified` - Document verified
- `document.rejected` - Document rejected

---

## Webhook Retry Logic

If webhook delivery fails, implement retry logic:

```javascript
async function sendWebhook(url, data, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                return { success: true };
            }
        } catch (error) {
            console.error(`Webhook attempt ${attempt} failed:`, error);

            if (attempt < maxRetries) {
                // Wait before retry (exponential backoff)
                await new Promise(resolve =>
                    setTimeout(resolve, 1000 * Math.pow(2, attempt))
                );
            }
        }
    }

    return { success: false, error: 'Max retries exceeded' };
}
```

---

## Webhook Logs

Log all webhook events for debugging:

```javascript
const webhookLog = {
    timestamp: new Date().toISOString(),
    type: 'application.status.updated',
    applicationId: 'INS-123',
    payload: { ... },
    status: 'success',
    responseTime: '150ms'
};
```

Store logs in database or logging service (Datadog, LogRocket, etc.)

---

## Production Checklist

- [ ] Implement signature verification
- [ ] Add webhook secret to environment variables
- [ ] Set up IP whitelisting
- [ ] Implement retry logic
- [ ] Add webhook logging
- [ ] Configure Supabase webhooks
- [ ] Test all webhook endpoints
- [ ] Set up monitoring and alerts
- [ ] Document webhook URLs for external systems
- [ ] Add rate limiting for webhook endpoints

---

## Webhook URLs Summary

| Webhook Type | Endpoint | Purpose |
|--------------|----------|---------|
| Application Status | `/api/webhooks/application-status` | Status updates from external systems |
| Supabase Events | `/api/webhooks/supabase` | Database change notifications |
| Payment | `/api/webhooks/payment` | Payment processor notifications |

---

**Last Updated:** January 2025
