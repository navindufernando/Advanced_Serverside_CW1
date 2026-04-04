import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Alumni Influencers Platform API',
      version: '1.0.0',
      description: 'REST API for the Alumni Influencers Platform. Interactive docs at /api-docs.',
      contact: { name: 'Alumni Influencers Support', email: 'support@eastminster.ac.uk' }
    },
    servers: [{ url: process.env.BASE_URL || 'http://localhost:3000', description: 'Development server' }],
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
      { name: 'Public API', description: 'Client facing endpoints' }
    ]
  },
  apis: ['./routes/api.js']
};

const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;
