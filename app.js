/**
 * @author Hasantha Kariyawasam
 * @module 6COSC022W Advanced Server-Side Web Development
 */
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';
import flash from 'connect-flash';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import hpp from 'hpp';
import swaggerUi from 'swagger-ui-express';

import config from './config/app.js';
import swaggerSpec from './config/swagger.js';
import { sequelize } from './models/index.js';
import { extractUser, attachUserToLocals } from './middlewares/auth.js';
import { initCronJobs } from './utils/cron.js';

// Import routes
import authRoutes from './routes/auth.js';
import profileRoutes from './routes/profile.js';
import biddingRoutes from './routes/bidding.js';
import developerRoutes from './routes/developer.js';
import apiRoutes from './routes/api.js';

// ESM equivalent of __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// SECURITY MIDDLEWARE

// Helmet.js — sets various HTTP security headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "cdn.jsdelivr.net"],
      scriptSrc: ["'self'", "'unsafe-inline'", "cdn.jsdelivr.net"],
      fontSrc: ["'self'", "cdn.jsdelivr.net"],
      imgSrc: ["'self'", "data:"]
    }
  },
  crossOriginEmbedderPolicy: false
}));

// CORS — restrict to configured origin
app.use(cors({
  origin: config.baseUrl,
  credentials: true
}));

// HTTP Parameter Pollution protection
app.use(hpp());

// Rate Limiting — prevents brute force and DDoS
const generalLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false
});
app.use(generalLimiter);

// Stricter rate limit for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many authentication attempts, please try again after 15 minutes.',
  standardHeaders: true,
  legacyHeaders: false
});

// CORE MIDDLEWARE

// Request logging in development
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// Body parsing with size limits for security
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(cookieParser());

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// View engine — EJS with layouts
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// EJS layout wrapper — renders body inside main layout
app.use((req, res, next) => {
  const originalRender = res.render.bind(res);
  res.render = function (view, options = {}) {
    app.render(view, { ...options, ...res.locals }, (err, body) => {
      if (err) return next(err);
      originalRender('layouts/main', {
        ...options,
        ...res.locals,
        body,
        title: options.title || ''
      });
    });
  };
  next();
});

// Session configuration (used for flash messages)
app.use(session({
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: config.nodeEnv === 'production',
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
    sameSite: 'lax'
  }
}));

// Flash messages
app.use(flash());
app.use((req, res, next) => {
  res.locals.messages = {
    success: req.flash('success'),
    error: req.flash('error'),
    errors: req.flash('errors')
  };
  next();
});

// JWT authentication — extract user from cookie on every request
app.use(extractUser);
app.use(attachUserToLocals);

// ROUTES

// API routes (JSON responses, no CSRF needed — uses JWT/API key auth)
app.use('/api/v1', apiRoutes);

// CSRF token placeholder for web views
app.use((req, res, next) => {
  res.locals.csrfToken = '';
  next();
});

// Homepage
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

// Web routes (with rate limiting on auth)
app.use('/auth', authLimiter, authRoutes);
app.use('/profile', profileRoutes);
app.use('/bidding', biddingRoutes);
app.use('/developer', developerRoutes);

// Swagger API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Alumni Influencers API Documentation'
}));

// ERROR HANDLING

// 404 Handler
app.use((req, res) => {
  res.status(404).render('index', { title: '404 - Page Not Found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);

  if (err.code === 'LIMIT_FILE_SIZE') {
    req.flash('error', 'File too large. Maximum size is 5MB.');
    return res.redirect('back');
  }

  res.status(500).render('index', { title: 'Server Error' });
});

// SERVER START
const PORT = config.port;

async function startServer() {
  try {
    // Test TCP connection to MySQL database
    await sequelize.authenticate();
    console.log(' Database connection established (TCP port 3306).');

    // Sync models — create tables if they don't exist
    await sequelize.sync({ alter: config.nodeEnv === 'development' });
    console.log(' Database models synchronised.');

    // Initialise cron jobs for automated winner selection
    initCronJobs();

    // Start the Express server
    app.listen(PORT, () => {
      console.log(`\n Alumni Influencers Platform running on ${config.baseUrl}`);
      console.log(` API Documentation: ${config.baseUrl}/api-docs`);
      console.log(` Environment: ${config.nodeEnv}\n`);
    });
  } catch (error) {
    console.error(' Unable to start server:', error.message);
    process.exit(1);
  }
}

startServer();

export default app;
