# Insurance Portal - Complete URL Reference

Quick reference guide for all URLs, endpoints, and configurations.

---

## 🌐 Base URLs

### Development (Local)
```
Application:  http://localhost:3000
API Base:     http://localhost:3000/api
```

### Production (Update after deployment)
```
Application:  https://your-domain.com
API Base:     https://your-domain.com/api
```

---

## 📄 Frontend URLs

| Page | URL |
|------|-----|
| Home / Application Form | http://localhost:3000/ |

---

## 🔌 API Endpoints

### Health & System

| Endpoint | Method | URL |
|----------|--------|-----|
| Health Check | GET | http://localhost:3000/api/health |

### Insurance Applications

| Endpoint | Method | URL | Auth Required |
|----------|--------|-----|---------------|
| Submit Application | POST | http://localhost:3000/api/insurance/submit | No |
| Get All Applications | GET | http://localhost:3000/api/insurance/applications | Yes* |
| Get Application by ID | GET | http://localhost:3000/api/insurance/applications/:id | Yes* |
| Get Statistics | GET | http://localhost:3000/api/insurance/statistics | Yes* |

*Should be protected with authentication in production

---

## 🗄️ Supabase URLs

### Supabase Dashboard
```
https://supabase.com/dashboard
```

### Your Project URL
```
https://kteutayjbzmirzahxrsp.supabase.co
```

### Supabase REST API
```
Base: https://kteutayjbzmirzahxrsp.supabase.co/rest/v1/
Table: https://kteutayjbzmirzahxrsp.supabase.co/rest/v1/insurance_applications
```

### Direct Database Operations

**Get all applications:**
```
GET https://kteutayjbzmirzahxrsp.supabase.co/rest/v1/insurance_applications
Headers:
  apikey: your-anon-key
  Authorization: Bearer your-anon-key
```

**Insert application:**
```
POST https://kteutayjbzmirzahxrsp.supabase.co/rest/v1/insurance_applications
Headers:
  apikey: your-anon-key
  Authorization: Bearer your-anon-key
  Content-Type: application/json
```

**Query specific application:**
```
GET https://kteutayjbzmirzahxrsp.supabase.co/rest/v1/insurance_applications?application_id=eq.INS-123
Headers:
  apikey: your-anon-key
  Authorization: Bearer your-anon-key
```

---

## 🪝 Webhook URLs

| Webhook Type | URL | Purpose |
|--------------|-----|---------|
| Application Status | http://localhost:3000/api/webhooks/application-status | Receive status updates |
| Supabase Events | http://localhost:3000/api/webhooks/supabase | Database change notifications |
| Payment | http://localhost:3000/api/webhooks/payment | Payment confirmations |

### Production Webhook URLs
```
https://your-domain.com/api/webhooks/application-status
https://your-domain.com/api/webhooks/supabase
https://your-domain.com/api/webhooks/payment
```

---

## 📚 API Documentation

### OpenAPI Schema
```
JSON: http://localhost:3000/api/schema
File: /openapi.json
```

### Swagger UI (when implemented)
```
http://localhost:3000/api-docs
```

---

## 🧪 Testing URLs

### cURL Examples

**Health Check:**
```bash
curl http://localhost:3000/api/health
```

**Submit Application:**
```bash
curl -X POST http://localhost:3000/api/insurance/submit \
  -H "Content-Type: application/json" \
  -d @test-application.json
```

**Get All Applications:**
```bash
curl http://localhost:3000/api/insurance/applications
```

**Get Statistics:**
```bash
curl http://localhost:3000/api/insurance/statistics
```

---

## 🔐 Authentication URLs (Future Implementation)

| Endpoint | Method | URL |
|----------|--------|-----|
| Login | POST | http://localhost:3000/api/auth/login |
| Register | POST | http://localhost:3000/api/auth/register |
| Logout | POST | http://localhost:3000/api/auth/logout |
| Refresh Token | POST | http://localhost:3000/api/auth/refresh |

---

## 📊 Admin Dashboard URLs (Future Implementation)

| Page | URL |
|------|-----|
| Dashboard | http://localhost:3000/admin |
| Applications List | http://localhost:3000/admin/applications |
| Application Details | http://localhost:3000/admin/applications/:id |
| Statistics | http://localhost:3000/admin/statistics |
| Settings | http://localhost:3000/admin/settings |

---

## 🌍 Environment-Specific URLs

### Development
```env
BASE_URL=http://localhost:3000
API_BASE_URL=http://localhost:3000/api
SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
```

### Staging (Example)
```env
BASE_URL=https://staging.insurance-portal.com
API_BASE_URL=https://staging.insurance-portal.com/api
SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
```

### Production (Example)
```env
BASE_URL=https://insurance-portal.com
API_BASE_URL=https://insurance-portal.com/api
SUPABASE_URL=https://kteutayjbzmirzahxrsp.supabase.co
```

---

## 📱 API Response Format

All API responses follow this format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]
}
```

---

## 🔗 Quick Links

| Resource | URL |
|----------|-----|
| Local Application | http://localhost:3000 |
| API Health | http://localhost:3000/api/health |
| Supabase Dashboard | https://supabase.com/dashboard/project/kteutayjbzmirzahxrsp |
| OpenAPI Schema | See `/openapi.json` |
| API Documentation | See `/API_ENDPOINTS.md` |
| Webhook Guide | See `/WEBHOOKS.md` |

---

## 🚀 Deployment URLs

### Popular Hosting Platforms

**Vercel:**
```
https://your-project.vercel.app
```

**Heroku:**
```
https://your-app-name.herokuapp.com
```

**Railway:**
```
https://your-app-name.railway.app
```

**Render:**
```
https://your-app-name.onrender.com
```

**DigitalOcean App Platform:**
```
https://your-app-name.ondigitalocean.app
```

---

## 📝 Important Notes

1. **Replace localhost URLs** with your actual domain after deployment
2. **Update environment variables** for each environment
3. **Secure admin endpoints** with authentication
4. **Use HTTPS** in production
5. **Configure CORS** for specific domains in production
6. **Set up monitoring** for all endpoints
7. **Update Supabase webhooks** with production URLs

---

## 🔧 Configuration Files

All URLs are configured in:
- **`.env`** - Your active configuration (not in git)
- **`.env.example`** - Template for new environments
- **`server.js`** - Server configuration
- **`API_ENDPOINTS.md`** - Complete API documentation
- **`WEBHOOKS.md`** - Webhook configuration

---

## 📞 Support

For issues with:
- **Application URLs**: Check `server.js` and `.env`
- **API Endpoints**: Check `src/routes/`
- **Supabase URLs**: Check Supabase Dashboard
- **Webhooks**: Check `WEBHOOKS.md`

---

**Quick Start:**
1. Ensure `.env` file exists with correct values
2. Run `npm start`
3. Visit http://localhost:3000
4. Test API at http://localhost:3000/api/health

**Last Updated:** January 2025
**Version:** 1.0.0
