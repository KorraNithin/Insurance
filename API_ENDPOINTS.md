# Insurance Portal - API Documentation

Complete list of all URLs, endpoints, and configurations for the Insurance Portal project.

---

## Base URLs

### Local Development
```
BASE_URL: http://localhost:3000
API_BASE_URL: http://localhost:3000/api
```

### Production (Update after deployment)
```
BASE_URL: https://your-domain.com
API_BASE_URL: https://your-domain.com/api
```

---

## Application URLs

### Frontend
```
Home Page / Form:           http://localhost:3000/
```

### Health Check
```
GET http://localhost:3000/api/health

Response:
{
  "success": true,
  "message": "Insurance Portal API is running",
  "timestamp": "2025-01-16T12:00:00.000Z",
  "environment": "development"
}
```

---

## Insurance Application API Endpoints

### 1. Submit Application
**POST** `/api/insurance/submit`

**URL:** `http://localhost:3000/api/insurance/submit`

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john.doe@example.com",
  "phone": "123-456-7890",
  "dob": "1990-01-15",
  "gender": "male",
  "address": "123 Main Street",
  "city": "New York",
  "state": "NY",
  "postalCode": "10001",
  "policyType": "life",
  "coverageAmount": "500000",
  "previousInsurance": "yes",
  "startDate": "2025-02-01",
  "additionalInfo": "I need comprehensive coverage",
  "terms": "on"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Insurance application submitted successfully",
  "data": {
    "applicationId": "INS-1234567890-ABC123XYZ",
    "submittedAt": "2025-01-16T12:00:00.000Z",
    "status": "pending"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Valid email address is required"
    }
  ]
}
```

---

### 2. Get All Applications
**GET** `/api/insurance/applications`

**URL:** `http://localhost:3000/api/insurance/applications`

**Note:** Should be protected with authentication in production

**Response (200):**
```json
{
  "success": true,
  "count": 25,
  "data": [
    {
      "id": "INS-1234567890-ABC123XYZ",
      "fullName": "John Doe",
      "email": "john.doe@example.com",
      "phone": "123-456-7890",
      "dob": "1990-01-15",
      "gender": "male",
      "address": "123 Main Street",
      "city": "New York",
      "state": "NY",
      "postalCode": "10001",
      "policyType": "life",
      "coverageAmount": "500000",
      "previousInsurance": "yes",
      "startDate": "2025-02-01",
      "additionalInfo": "I need comprehensive coverage",
      "terms": "on",
      "status": "pending",
      "submittedAt": "2025-01-16T12:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Application by ID
**GET** `/api/insurance/applications/:id`

**URL Example:** `http://localhost:3000/api/insurance/applications/INS-1234567890-ABC123XYZ`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "INS-1234567890-ABC123XYZ",
    "fullName": "John Doe",
    "email": "john.doe@example.com",
    "status": "pending",
    "submittedAt": "2025-01-16T12:00:00.000Z"
  }
}
```

**Response (404):**
```json
{
  "success": false,
  "message": "Application not found"
}
```

---

### 4. Get Statistics
**GET** `/api/insurance/statistics`

**URL:** `http://localhost:3000/api/insurance/statistics`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "total": 150,
    "byStatus": {
      "pending": 45,
      "approved": 85,
      "rejected": 20
    },
    "byPolicyType": {
      "auto": 35,
      "home": 28,
      "life": 42,
      "health": 30,
      "business": 15
    }
  }
}
```

---

## Supabase Database URLs

### Supabase Project URL
```
https://kteutayjbzmirzahxrsp.supabase.co
```

### Supabase API URL
```
https://kteutayjbzmirzahxrsp.supabase.co/rest/v1/
```

### Direct Database Endpoints (via Supabase REST API)

**Get All Applications:**
```
GET https://kteutayjbzmirzahxrsp.supabase.co/rest/v1/insurance_applications
Headers:
  apikey: your-anon-key
  Authorization: Bearer your-anon-key
```

**Insert Application:**
```
POST https://kteutayjbzmirzahxrsp.supabase.co/rest/v1/insurance_applications
Headers:
  apikey: your-anon-key
  Authorization: Bearer your-anon-key
  Content-Type: application/json
Body: {...}
```

**Get Application by ID:**
```
GET https://kteutayjbzmirzahxrsp.supabase.co/rest/v1/insurance_applications?application_id=eq.INS-123
Headers:
  apikey: your-anon-key
  Authorization: Bearer your-anon-key
```

---

## Webhook URLs

### Webhook Endpoint (to be implemented)
```
POST http://localhost:3000/api/webhooks/application-status
```

This endpoint can receive status updates from external systems.

**Request Body:**
```json
{
  "applicationId": "INS-1234567890-ABC123XYZ",
  "status": "approved",
  "timestamp": "2025-01-16T12:00:00.000Z",
  "notes": "Application approved by underwriter"
}
```

### Supabase Database Webhooks
Configure in Supabase Dashboard → Database → Webhooks

**Webhook URL for external systems:**
```
POST https://your-domain.com/api/webhooks/supabase
```

**Events to listen for:**
- INSERT on insurance_applications
- UPDATE on insurance_applications

---

## API Schema / OpenAPI Specification

### OpenAPI JSON URL (once implemented)
```
GET http://localhost:3000/api/schema
GET http://localhost:3000/api-docs (Swagger UI)
```

### Download OpenAPI Schema
```
File: /api/openapi.json
```

---

## Testing with cURL

### Submit Application
```bash
curl -X POST http://localhost:3000/api/insurance/submit \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "phone": "1234567890",
    "dob": "1990-01-01",
    "gender": "male",
    "address": "123 Test St",
    "city": "Test City",
    "state": "TS",
    "postalCode": "12345",
    "policyType": "life",
    "coverageAmount": "500000",
    "previousInsurance": "no",
    "startDate": "2025-02-01",
    "additionalInfo": "",
    "terms": "on"
  }'
```

### Get All Applications
```bash
curl http://localhost:3000/api/insurance/applications
```

### Get Statistics
```bash
curl http://localhost:3000/api/insurance/statistics
```

### Health Check
```bash
curl http://localhost:3000/api/health
```

---

## Testing with Postman

### Import Collection
1. Open Postman
2. Import → Link
3. Use the postman_collection.json file (see project root)

### Environment Variables
```
base_url: http://localhost:3000
api_url: http://localhost:3000/api
```

---

## CORS Configuration

### Allowed Origins (configured in server.js)
```
Development: *
Production: Configure specific domains
```

### Allowed Methods
```
GET, POST, PUT, DELETE, OPTIONS
```

### Allowed Headers
```
Content-Type, Authorization
```

---

## Rate Limiting (to be implemented)

### Recommended Limits
```
Public endpoints: 100 requests per 15 minutes
Submit endpoint: 10 requests per hour per IP
Admin endpoints: 1000 requests per hour
```

---

## Environment-Specific URLs

### Development
```
BASE_URL=http://localhost:3000
SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
```

### Staging (example)
```
BASE_URL=https://staging.insurance-portal.com
SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
```

### Production (example)
```
BASE_URL=https://insurance-portal.com
SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
```

---

## API Response Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET request |
| 201 | Created | Successful POST (application submitted) |
| 400 | Bad Request | Validation errors |
| 404 | Not Found | Application ID not found |
| 500 | Server Error | Internal server error |

---

## Security Headers

All responses include these security headers:
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block
- Content-Security-Policy: (configured)

---

## Next Steps

1. **Deploy Application** - Choose hosting platform
2. **Update Production URLs** - Replace localhost with actual domain
3. **Implement Webhooks** - Add webhook handlers
4. **Add Authentication** - Protect admin endpoints
5. **Set up Monitoring** - Track API usage and errors

---

**Last Updated:** January 2025
**Version:** 1.0.0
