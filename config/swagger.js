import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Alumni Influencers Platform API',
      version: '1.0.0',
      description: 'REST API for the Alumni Influencers Platform. 45 endpoints covering authentication, profile management, blind bidding, API key management, and the public alumni-of-the-day endpoint.',
      contact: { name: 'Alumni Influencers Support', email: 'support@eastminster.ac.uk' }
    },
    servers: [{ url: process.env.BASE_URL || 'http://localhost:3000', description: 'Development server' }],
    components: {
      securitySchemes: {
        BearerJWT: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', description: 'JWT token from POST /api/v1/auth/login' },
        ApiKeyAuth: { type: 'http', scheme: 'bearer', description: 'API key from POST /api/v1/developer/keys' }
      }
    },
    tags: [
      { name: 'Health', description: 'API health check' },
      { name: 'Authentication', description: 'Register, login, verify, reset' },
      { name: 'Profile', description: 'Alumni profile management' },
      { name: 'Degrees', description: 'Degree CRUD' },
      { name: 'Certifications', description: 'Certification CRUD' },
      { name: 'Licences', description: 'Licence CRUD' },
      { name: 'Professional Courses', description: 'Course CRUD' },
      { name: 'Employment', description: 'Employment CRUD' },
      { name: 'Bidding', description: 'Blind bidding system' },
      { name: 'Developer', description: 'API key management' },
      { name: 'Public API', description: 'Client-facing endpoints' }
    ],
    paths: {
      '/api/v1/health': {
        get: { summary: 'Health check', tags: ['Health'], responses: { 200: { description: 'API running, DB connected' }, 503: { description: 'DB connection failed' } } }
      },
      '/api/v1/auth/register': {
        post: { summary: 'Register new alumni', tags: ['Authentication'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['email', 'password', 'first_name', 'last_name', 'confirm_password'], properties: { email: { type: 'string', example: 'user@eastminster.ac.uk' }, password: { type: 'string', example: 'SecurePass@123' }, first_name: { type: 'string', example: 'John' }, last_name: { type: 'string', example: 'Doe' }, confirm_password: { type: 'string', example: 'SecurePass@123' } } } } } }, responses: { 201: { description: 'Registered, verification email sent' }, 400: { description: 'Validation error' }, 409: { description: 'Email exists' } } }
      },
      '/api/v1/auth/login': {
        post: { summary: 'Login and get JWT token', tags: ['Authentication'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['email', 'password'], properties: { email: { type: 'string', example: 'john.doe@eastminster.ac.uk' }, password: { type: 'string', example: 'Test@1234' } } } } } }, responses: { 200: { description: 'Login successful, JWT returned' }, 401: { description: 'Invalid credentials' } } }
      },
      '/api/v1/auth/verify-email/{token}': {
        get: { summary: 'Verify email with token', tags: ['Authentication'], parameters: [{ in: 'path', name: 'token', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'Email verified' }, 400: { description: 'Invalid token' } } }
      },
      '/api/v1/auth/forgot-password': {
        post: { summary: 'Request password reset', tags: ['Authentication'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { email: { type: 'string' } } } } } }, responses: { 200: { description: 'Reset email sent if account exists' } } }
      },
      '/api/v1/auth/reset-password/{token}': {
        post: { summary: 'Reset password', tags: ['Authentication'], parameters: [{ in: 'path', name: 'token', required: true, schema: { type: 'string' } }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { password: { type: 'string' }, confirm_password: { type: 'string' } } } } } }, responses: { 200: { description: 'Password reset' }, 400: { description: 'Invalid token' } } }
      },
      '/api/v1/auth/logout': {
        post: { summary: 'Logout', tags: ['Authentication'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Logged out' } } }
      },
      '/api/v1/auth/resend-verification': {
        post: { summary: 'Resend verification email', tags: ['Authentication'], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { email: { type: 'string' } } } } } }, responses: { 200: { description: 'Email resent' } } }
      },
      '/api/v1/profiles/me': {
        get: { summary: 'Get my full profile', tags: ['Profile'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Full profile data' }, 401: { description: 'Not authenticated' } } },
        put: { summary: 'Update my profile', tags: ['Profile'], security: [{ BearerJWT: [] }], requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { biography: { type: 'string' }, linkedin_url: { type: 'string' }, phone: { type: 'string' }, current_job_title: { type: 'string' }, current_company: { type: 'string' } } } } } }, responses: { 200: { description: 'Updated' } } }
      },
      '/api/v1/profiles/me/image': {
        post: { summary: 'Upload profile image', tags: ['Profile'], security: [{ BearerJWT: [] }], requestBody: { content: { 'multipart/form-data': { schema: { type: 'object', properties: { profile_image: { type: 'string', format: 'binary' } } } } } }, responses: { 200: { description: 'Image uploaded' } } }
      },
      '/api/v1/profiles/me/completion': {
        get: { summary: 'Profile completion status', tags: ['Profile'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Completion percentage' } } }
      },
      '/api/v1/profiles/me/degrees': {
        get: { summary: 'List my degrees', tags: ['Degrees'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Array of degrees' } } },
        post: { summary: 'Add a degree', tags: ['Degrees'], security: [{ BearerJWT: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['title', 'institution'], properties: { title: { type: 'string', example: 'BSc Computer Science' }, institution: { type: 'string', example: 'University of Eastminster' }, url: { type: 'string', example: 'https://eastminster.ac.uk/courses/cs' }, completion_date: { type: 'string', format: 'date', example: '2020-06-15' } } } } } }, responses: { 201: { description: 'Degree added' } } }
      },
      '/api/v1/profiles/me/degrees/{id}': {
        put: { summary: 'Update a degree', tags: ['Degrees'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', properties: { title: { type: 'string' }, institution: { type: 'string' }, url: { type: 'string' }, completion_date: { type: 'string', format: 'date' } } } } } }, responses: { 200: { description: 'Updated' }, 404: { description: 'Not found' } } },
        delete: { summary: 'Delete a degree', tags: ['Degrees'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Deleted' }, 404: { description: 'Not found' } } }
      },
      '/api/v1/profiles/me/certifications': {
        get: { summary: 'List certifications', tags: ['Certifications'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Array' } } },
        post: { summary: 'Add certification', tags: ['Certifications'], security: [{ BearerJWT: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['title', 'issuing_organisation'], properties: { title: { type: 'string', example: 'AWS Solutions Architect' }, issuing_organisation: { type: 'string', example: 'Amazon Web Services' }, url: { type: 'string' }, completion_date: { type: 'string', format: 'date' } } } } } }, responses: { 201: { description: 'Added' } } }
      },
      '/api/v1/profiles/me/certifications/{id}': {
        put: { summary: 'Update certification', tags: ['Certifications'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { title: { type: 'string' }, issuing_organisation: { type: 'string' }, url: { type: 'string' }, completion_date: { type: 'string', format: 'date' } } } } } }, responses: { 200: { description: 'Updated' } } },
        delete: { summary: 'Delete certification', tags: ['Certifications'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Deleted' } } }
      },
      '/api/v1/profiles/me/licences': {
        get: { summary: 'List licences', tags: ['Licences'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Array' } } },
        post: { summary: 'Add licence', tags: ['Licences'], security: [{ BearerJWT: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['title', 'awarding_body'], properties: { title: { type: 'string', example: 'CITP' }, awarding_body: { type: 'string', example: 'BCS' }, url: { type: 'string' }, completion_date: { type: 'string', format: 'date' } } } } } }, responses: { 201: { description: 'Added' } } }
      },
      '/api/v1/profiles/me/licences/{id}': {
        put: { summary: 'Update licence', tags: ['Licences'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { title: { type: 'string' }, awarding_body: { type: 'string' }, url: { type: 'string' }, completion_date: { type: 'string', format: 'date' } } } } } }, responses: { 200: { description: 'Updated' } } },
        delete: { summary: 'Delete licence', tags: ['Licences'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Deleted' } } }
      },
      '/api/v1/profiles/me/courses': {
        get: { summary: 'List courses', tags: ['Professional Courses'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Array' } } },
        post: { summary: 'Add course', tags: ['Professional Courses'], security: [{ BearerJWT: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['title', 'provider'], properties: { title: { type: 'string', example: 'ML Specialisation' }, provider: { type: 'string', example: 'Coursera' }, url: { type: 'string' }, completion_date: { type: 'string', format: 'date' } } } } } }, responses: { 201: { description: 'Added' } } }
      },
      '/api/v1/profiles/me/courses/{id}': {
        put: { summary: 'Update course', tags: ['Professional Courses'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { title: { type: 'string' }, provider: { type: 'string' }, url: { type: 'string' }, completion_date: { type: 'string', format: 'date' } } } } } }, responses: { 200: { description: 'Updated' } } },
        delete: { summary: 'Delete course', tags: ['Professional Courses'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Deleted' } } }
      },
      '/api/v1/profiles/me/employments': {
        get: { summary: 'List employment', tags: ['Employment'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Array' } } },
        post: { summary: 'Add employment', tags: ['Employment'], security: [{ BearerJWT: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['job_title', 'company', 'start_date'], properties: { job_title: { type: 'string', example: 'Software Engineer' }, company: { type: 'string', example: 'Google' }, start_date: { type: 'string', format: 'date', example: '2020-01-15' }, end_date: { type: 'string', format: 'date' }, is_current: { type: 'boolean', example: true } } } } } }, responses: { 201: { description: 'Added' } } }
      },
      '/api/v1/profiles/me/employments/{id}': {
        put: { summary: 'Update employment', tags: ['Employment'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], requestBody: { content: { 'application/json': { schema: { type: 'object', properties: { job_title: { type: 'string' }, company: { type: 'string' }, start_date: { type: 'string', format: 'date' }, end_date: { type: 'string', format: 'date' }, is_current: { type: 'boolean' } } } } } }, responses: { 200: { description: 'Updated' } } },
        delete: { summary: 'Delete employment', tags: ['Employment'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Deleted' } } }
      },
      '/api/v1/bids/tomorrow': {
        get: { summary: 'View tomorrow slot info', tags: ['Bidding'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Slot date, bidding open/closed status' } } }
      },
      '/api/v1/bids/status': {
        get: { summary: 'Get bid status (winning/losing - blind)', tags: ['Bidding'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Win/lose feedback without revealing amounts' } } }
      },
      '/api/v1/bids': {
        post: { summary: 'Place a bid (closes at 6 PM)', tags: ['Bidding'], security: [{ BearerJWT: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['amount'], properties: { amount: { type: 'number', example: 250.00 } } } } } }, responses: { 201: { description: 'Bid placed' }, 400: { description: 'Validation error' }, 403: { description: 'Bidding closed or monthly limit' } } },
        put: { summary: 'Update bid (increase only)', tags: ['Bidding'], security: [{ BearerJWT: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['amount'], properties: { amount: { type: 'number', example: 350.00 } } } } } }, responses: { 200: { description: 'Bid updated' }, 400: { description: 'Must be higher' } } }
      },
      '/api/v1/bids/{id}': {
        delete: { summary: 'Cancel a bid', tags: ['Bidding'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Cancelled' } } }
      },
      '/api/v1/bids/history': {
        get: { summary: 'Bid history (paginated)', tags: ['Bidding'], security: [{ BearerJWT: [] }], parameters: [{ in: 'query', name: 'page', schema: { type: 'integer', default: 1 } }], responses: { 200: { description: 'Paginated history' } } }
      },
      '/api/v1/bids/monthly-status': {
        get: { summary: 'Monthly limit status (X/3)', tags: ['Bidding'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Current wins and remaining slots' } } }
      },
      '/api/v1/bids/university-event': {
        post: { summary: 'Mark university event attendance (4th slot)', tags: ['Bidding'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Event recorded, extra slot granted' } } }
      },
      '/api/v1/developer/keys': {
        get: { summary: 'List my API keys', tags: ['Developer'], security: [{ BearerJWT: [] }], responses: { 200: { description: 'Array of keys' } } },
        post: { summary: 'Generate new API key', tags: ['Developer'], security: [{ BearerJWT: [] }], requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['name'], properties: { name: { type: 'string', example: 'AR Client Key' } } } } } }, responses: { 201: { description: 'Key generated' } } }
      },
      '/api/v1/developer/keys/{id}/stats': {
        get: { summary: 'API key usage statistics', tags: ['Developer'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Usage stats with logs' } } }
      },
      '/api/v1/developer/keys/{id}/revoke': {
        post: { summary: 'Revoke an API key', tags: ['Developer'], security: [{ BearerJWT: [] }], parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }], responses: { 200: { description: 'Key revoked' } } }
      },
      '/api/v1/alumni-of-the-day': {
        get: { summary: 'Get featured Alumni of the Day', tags: ['Public API'], security: [{ ApiKeyAuth: [] }], responses: { 200: { description: 'Full alumni profile JSON' }, 401: { description: 'Invalid API key' }, 404: { description: 'No alumni selected today' } } }
      }
    }
  },
  apis: []
};

const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;