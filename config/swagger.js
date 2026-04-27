import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Alumni Influencers Platform API",
      version: "2.0.0",
      description:
        "REST API for the Alumni Influencers Platform. Covers authentication, profile management, blind bidding, API key management with scoped permissions, university analytics, and the public alumni-of-the-day endpoint.\n\n## API Key Scoping\n\n| Client Platform | Permissions | Cannot Access |\n|---|---|---|\n| Analytics Dashboard | read:alumni, read:analytics | AR app endpoints |\n| Mobile AR App | read:alumni_of_day | Analytics endpoints |\n| Full Access | All permissions | Nothing restricted |",
      contact: { name: "Navindu Fernando", email: "support@westminster.ac.uk" },
    },
    servers: [
      {
        url: process.env.BASE_URL || "http://localhost:3000",
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        BearerJWT: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "JWT token from POST /api/v1/auth/login",
        },
        ApiKeyAuth: {
          type: "http",
          scheme: "bearer",
          description:
            "Scoped API key from POST /api/v1/developer/keys. Permissions depend on client_type (analytics_dashboard | ar_app | full_access).",
        },
      },
    },
    tags: [
      { name: "Health", description: "API health check" },
      { name: "Authentication", description: "Register, login, verify, reset" },
      { name: "Profile", description: "Alumni profile management" },
      { name: "Degrees", description: "Degree CRUD" },
      { name: "Certifications", description: "Certification CRUD" },
      { name: "Licences", description: "Licence CRUD" },
      { name: "Professional Courses", description: "Course CRUD" },
      { name: "Employment", description: "Employment CRUD" },
      { name: "Bidding", description: "Blind bidding system" },
      {
        name: "Developer",
        description: "API key management with scoped permissions",
      },
      {
        name: "Analytics",
        description:
          "University analytics endpoints (requires read:analytics or read:alumni scope)",
      },
      {
        name: "Public API",
        description: "AR client endpoints (requires read:alumni_of_day scope)",
      },
    ],
    paths: {
      "/api/v1/health": {
        get: {
          summary: "Health check",
          tags: ["Health"],
          responses: {
            200: { description: "API running, DB connected" },
            503: { description: "DB connection failed" },
          },
        },
      },
      "/api/v1/auth/register": {
        post: {
          summary: "Register new alumni",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: [
                    "email",
                    "password",
                    "first_name",
                    "last_name",
                    "confirm_password",
                  ],
                  properties: {
                    email: {
                      type: "string",
                      example: "user@westminster.ac.uk",
                    },
                    password: { type: "string", example: "SecurePass@123" },
                    first_name: { type: "string" },
                    last_name: { type: "string" },
                    confirm_password: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Registered" },
            400: { description: "Validation error" },
            409: { description: "Email exists" },
          },
        },
      },
      "/api/v1/auth/login": {
        post: {
          summary: "Login and get JWT",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string" },
                    password: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "JWT returned" },
            401: { description: "Invalid credentials" },
          },
        },
      },
      "/api/v1/auth/verify-email/{token}": {
        get: {
          summary: "Verify email",
          tags: ["Authentication"],
          parameters: [
            {
              in: "path",
              name: "token",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            200: { description: "Verified" },
            400: { description: "Invalid token" },
          },
        },
      },
      "/api/v1/auth/forgot-password": {
        post: {
          summary: "Request password reset",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { email: { type: "string" } },
                },
              },
            },
          },
          responses: { 200: { description: "Reset email sent" } },
        },
      },
      "/api/v1/auth/reset-password/{token}": {
        post: {
          summary: "Reset password",
          tags: ["Authentication"],
          parameters: [
            {
              in: "path",
              name: "token",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    password: { type: "string" },
                    confirm_password: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Password reset" },
            400: { description: "Invalid token" },
          },
        },
      },
      "/api/v1/auth/logout": {
        post: {
          summary: "Logout",
          tags: ["Authentication"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Logged out" } },
        },
      },
      "/api/v1/auth/resend-verification": {
        post: {
          summary: "Resend verification email",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: { email: { type: "string" } },
                },
              },
            },
          },
          responses: { 200: { description: "Email resent" } },
        },
      },
      "/api/v1/profiles/me": {
        get: {
          summary: "Get my profile",
          tags: ["Profile"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Profile data" } },
        },
        put: {
          summary: "Update profile",
          tags: ["Profile"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    biography: { type: "string" },
                    linkedin_url: { type: "string" },
                    phone: { type: "string" },
                    current_job_title: { type: "string" },
                    current_company: { type: "string" },
                  },
                },
              },
            },
          },
          responses: { 200: { description: "Updated" } },
        },
      },
      "/api/v1/profiles/me/image": {
        post: {
          summary: "Upload profile image",
          tags: ["Profile"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            content: {
              "multipart/form-data": {
                schema: {
                  type: "object",
                  properties: {
                    profile_image: { type: "string", format: "binary" },
                  },
                },
              },
            },
          },
          responses: { 200: { description: "Uploaded" } },
        },
      },
      "/api/v1/profiles/me/completion": {
        get: {
          summary: "Profile completion",
          tags: ["Profile"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Completion %" } },
        },
      },
      "/api/v1/profiles/me/degrees": {
        get: {
          summary: "List degrees",
          tags: ["Degrees"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Array" } },
        },
        post: {
          summary: "Add degree",
          tags: ["Degrees"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "institution"],
                  properties: {
                    title: { type: "string" },
                    institution: { type: "string" },
                    url: { type: "string" },
                    completion_date: { type: "string", format: "date" },
                  },
                },
              },
            },
          },
          responses: { 201: { description: "Added" } },
        },
      },
      "/api/v1/profiles/me/degrees/{id}": {
        put: {
          summary: "Update degree",
          tags: ["Degrees"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    title: { type: "string" },
                    institution: { type: "string" },
                    url: { type: "string" },
                    completion_date: { type: "string", format: "date" },
                  },
                },
              },
            },
          },
          responses: { 200: { description: "Updated" } },
        },
        delete: {
          summary: "Delete degree",
          tags: ["Degrees"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Deleted" } },
        },
      },
      "/api/v1/profiles/me/certifications": {
        get: {
          summary: "List certifications",
          tags: ["Certifications"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Array" } },
        },
        post: {
          summary: "Add certification",
          tags: ["Certifications"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "issuing_organisation"],
                  properties: {
                    title: { type: "string" },
                    issuing_organisation: { type: "string" },
                    url: { type: "string" },
                    completion_date: { type: "string", format: "date" },
                  },
                },
              },
            },
          },
          responses: { 201: { description: "Added" } },
        },
      },
      "/api/v1/profiles/me/certifications/{id}": {
        put: {
          summary: "Update certification",
          tags: ["Certifications"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Updated" } },
        },
        delete: {
          summary: "Delete certification",
          tags: ["Certifications"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Deleted" } },
        },
      },
      "/api/v1/profiles/me/licences": {
        get: {
          summary: "List licences",
          tags: ["Licences"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Array" } },
        },
        post: {
          summary: "Add licence",
          tags: ["Licences"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "awarding_body"],
                  properties: {
                    title: { type: "string" },
                    awarding_body: { type: "string" },
                    url: { type: "string" },
                    completion_date: { type: "string", format: "date" },
                  },
                },
              },
            },
          },
          responses: { 201: { description: "Added" } },
        },
      },
      "/api/v1/profiles/me/licences/{id}": {
        put: {
          summary: "Update licence",
          tags: ["Licences"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Updated" } },
        },
        delete: {
          summary: "Delete licence",
          tags: ["Licences"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Deleted" } },
        },
      },
      "/api/v1/profiles/me/courses": {
        get: {
          summary: "List courses",
          tags: ["Professional Courses"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Array" } },
        },
        post: {
          summary: "Add course",
          tags: ["Professional Courses"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "provider"],
                  properties: {
                    title: { type: "string" },
                    provider: { type: "string" },
                    url: { type: "string" },
                    completion_date: { type: "string", format: "date" },
                  },
                },
              },
            },
          },
          responses: { 201: { description: "Added" } },
        },
      },
      "/api/v1/profiles/me/courses/{id}": {
        put: {
          summary: "Update course",
          tags: ["Professional Courses"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Updated" } },
        },
        delete: {
          summary: "Delete course",
          tags: ["Professional Courses"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Deleted" } },
        },
      },
      "/api/v1/profiles/me/employments": {
        get: {
          summary: "List employment",
          tags: ["Employment"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Array" } },
        },
        post: {
          summary: "Add employment",
          tags: ["Employment"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["job_title", "company", "start_date"],
                  properties: {
                    job_title: { type: "string" },
                    company: { type: "string" },
                    start_date: { type: "string", format: "date" },
                    end_date: { type: "string", format: "date" },
                    is_current: { type: "boolean" },
                  },
                },
              },
            },
          },
          responses: { 201: { description: "Added" } },
        },
      },
      "/api/v1/profiles/me/employments/{id}": {
        put: {
          summary: "Update employment",
          tags: ["Employment"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Updated" } },
        },
        delete: {
          summary: "Delete employment",
          tags: ["Employment"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Deleted" } },
        },
      },
      "/api/v1/bids/tomorrow": {
        get: {
          summary: "View tomorrow slot",
          tags: ["Bidding"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Slot info" } },
        },
      },
      "/api/v1/bids/status": {
        get: {
          summary: "Bid status (blind)",
          tags: ["Bidding"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Win/lose feedback" } },
        },
      },
      "/api/v1/bids": {
        post: {
          summary: "Place bid",
          tags: ["Bidding"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["amount"],
                  properties: { amount: { type: "number" } },
                },
              },
            },
          },
          responses: {
            201: { description: "Placed" },
            403: { description: "Closed/limit" },
          },
        },
        put: {
          summary: "Update bid (increase)",
          tags: ["Bidding"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["amount"],
                  properties: { amount: { type: "number" } },
                },
              },
            },
          },
          responses: { 200: { description: "Updated" } },
        },
      },
      "/api/v1/bids/{id}": {
        delete: {
          summary: "Cancel bid",
          tags: ["Bidding"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Cancelled" } },
        },
      },
      "/api/v1/bids/history": {
        get: {
          summary: "Bid history",
          tags: ["Bidding"],
          security: [{ BearerJWT: [] }],
          parameters: [
            { in: "query", name: "page", schema: { type: "integer" } },
          ],
          responses: { 200: { description: "Paginated history" } },
        },
      },
      "/api/v1/bids/monthly-status": {
        get: {
          summary: "Monthly limit (X/3)",
          tags: ["Bidding"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Status" } },
        },
      },
      "/api/v1/bids/university-event": {
        post: {
          summary: "Mark event attendance",
          tags: ["Bidding"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Recorded" } },
        },
      },
      "/api/v1/developer/keys": {
        get: {
          summary: "List API keys",
          tags: ["Developer"],
          security: [{ BearerJWT: [] }],
          responses: { 200: { description: "Keys with permissions" } },
        },
        post: {
          summary: "Generate scoped API key",
          description:
            "client_type determines permissions: analytics_dashboard → read:alumni + read:analytics; ar_app → read:alumni_of_day; full_access → all",
          tags: ["Developer"],
          security: [{ BearerJWT: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name"],
                  properties: {
                    name: { type: "string" },
                    client_type: {
                      type: "string",
                      enum: ["analytics_dashboard", "ar_app", "full_access"],
                    },
                  },
                },
              },
            },
          },
          responses: { 201: { description: "Key with permissions" } },
        },
      },
      "/api/v1/developer/keys/{id}/stats": {
        get: {
          summary: "Key usage stats",
          tags: ["Developer"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Stats" } },
        },
      },
      "/api/v1/developer/keys/{id}/revoke": {
        post: {
          summary: "Revoke key",
          tags: ["Developer"],
          security: [{ BearerJWT: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: { 200: { description: "Revoked" } },
        },
      },
      "/api/v1/analytics/overview": {
        get: {
          summary: "Analytics overview",
          description: "Requires read:analytics scope",
          tags: ["Analytics"],
          security: [{ ApiKeyAuth: [] }],
          responses: {
            200: { description: "Stats" },
            403: { description: "Insufficient permissions" },
          },
        },
      },
      "/api/v1/analytics/skills-gap": {
        get: {
          summary: "Skills gap analysis",
          description: "Requires read:analytics scope",
          tags: ["Analytics"],
          security: [{ ApiKeyAuth: [] }],
          responses: {
            200: { description: "Certifications/courses/licences data" },
            403: { description: "Insufficient permissions" },
          },
        },
      },
      "/api/v1/analytics/employment-sectors": {
        get: {
          summary: "Employment by sector",
          tags: ["Analytics"],
          security: [{ ApiKeyAuth: [] }],
          responses: {
            200: { description: "Sector data" },
            403: { description: "Insufficient permissions" },
          },
        },
      },
      "/api/v1/analytics/job-titles": {
        get: {
          summary: "Top job titles",
          tags: ["Analytics"],
          security: [{ ApiKeyAuth: [] }],
          responses: {
            200: { description: "Job titles" },
            403: { description: "Insufficient permissions" },
          },
        },
      },
      "/api/v1/analytics/top-employers": {
        get: {
          summary: "Top employers",
          tags: ["Analytics"],
          security: [{ ApiKeyAuth: [] }],
          parameters: [
            {
              in: "query",
              name: "limit",
              schema: { type: "integer", default: 10 },
            },
          ],
          responses: {
            200: { description: "Employers" },
            403: { description: "Insufficient permissions" },
          },
        },
      },
      "/api/v1/analytics/degree-distribution": {
        get: {
          summary: "Degree distribution",
          tags: ["Analytics"],
          security: [{ ApiKeyAuth: [] }],
          responses: {
            200: { description: "Degrees" },
            403: { description: "Insufficient permissions" },
          },
        },
      },
      "/api/v1/analytics/certifications": {
        get: {
          summary: "Certification trends",
          tags: ["Analytics"],
          security: [{ ApiKeyAuth: [] }],
          responses: {
            200: { description: "Year-by-year" },
            403: { description: "Insufficient permissions" },
          },
        },
      },
      "/api/v1/analytics/courses-trend": {
        get: {
          summary: "Course completion trends",
          tags: ["Analytics"],
          security: [{ ApiKeyAuth: [] }],
          responses: {
            200: { description: "Year-by-year" },
            403: { description: "Insufficient permissions" },
          },
        },
      },
      "/api/v1/analytics/alumni": {
        get: {
          summary: "Alumni directory (filtered)",
          description:
            "Requires read:alumni scope. Filter by programme, graduationYear, industrySector.",
          tags: ["Analytics"],
          security: [{ ApiKeyAuth: [] }],
          parameters: [
            { in: "query", name: "page", schema: { type: "integer" } },
            { in: "query", name: "programme", schema: { type: "string" } },
            {
              in: "query",
              name: "graduationYear",
              schema: { type: "integer" },
            },
            { in: "query", name: "industrySector", schema: { type: "string" } },
          ],
          responses: {
            200: { description: "Paginated alumni" },
            403: { description: "Insufficient permissions" },
          },
        },
      },
      "/api/v1/alumni-of-the-day": {
        get: {
          summary: "Alumni of the Day",
          description:
            "Requires read:alumni_of_day scope. An analytics_dashboard key will receive 403.",
          tags: ["Public API"],
          security: [{ ApiKeyAuth: [] }],
          responses: {
            200: { description: "Alumni profile" },
            403: { description: "Insufficient permissions" },
            404: { description: "No alumni today" },
          },
        },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;
