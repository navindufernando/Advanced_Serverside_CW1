import dotenv from 'dotenv';
dotenv.config();

const config = {
  port: parseInt(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  sessionSecret: process.env.SESSION_SECRET || 'fallback_secret',
  jwt: {
    secret: process.env.JWT_SECRET || 'jwt_secret_change_this_in_production_2026',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    cookieName: 'jwt_token'
  },
  smtp: {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.EMAIL_FROM || 'noreply@westminster.ac.uk',
    fromName: process.env.EMAIL_FROM_NAME || 'Alumni Influencers Platform'
  },
  bcryptSaltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12,
  emailVerificationTokenExpiry: parseInt(process.env.EMAIL_VERIFICATION_TOKEN_EXPIRY) || 1440,
  passwordResetTokenExpiry: parseInt(process.env.PASSWORD_RESET_TOKEN_EXPIRY) || 60,
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000,
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100
  },
  apiKeyPrefix: process.env.API_KEY_PREFIX || 'alumni_api_',
  biddingCutoffHour: parseInt(process.env.BIDDING_CUTOFF_HOUR) || 18,
  maxMonthlyWins: parseInt(process.env.MAX_MONTHLY_WINS) || 3,
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 5242880,
  allowedFileTypes: (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/gif,image/webp').split(','),
  universityDomain: process.env.UNIVERSITY_DOMAIN || 'westminster.ac.uk'
};

export default config;
