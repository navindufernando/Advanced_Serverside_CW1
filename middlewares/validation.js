import { body, param, validationResult } from 'express-validator';

/**
 * Handle validation errors and returns to previous page with errors
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Detect if this is an API request (JSON expected)
    const isApiRoute = req.originalUrl.startsWith('/api/');
    const wantsJson = req.headers['content-type'] === 'application/json' ||
                      req.headers['accept']?.includes('application/json') ||
                      isApiRoute;

    if (wantsJson) {
      // API: return 400 with JSON error details
      return res.status(400).json({
        success: false,
        errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
      });
    }

    // Web form: flash errors and redirect back
    req.flash('errors', errors.array().map(e => e.msg));
    req.flash('formData', req.body);
    return res.redirect('back');
  }
  next();
};

// REGISTRATION VALIDATION 
const registerValidation = [
  body('first_name')
    .trim()
    .notEmpty().withMessage('First name is required')
    .isLength({ min: 2, max: 100 }).withMessage('First name must be 2-100 characters')
    .matches(/^[a-zA-Z\s'-]+$/).withMessage('First name contains invalid characters')
    .escape(),

  body('last_name')
    .trim()
    .notEmpty().withMessage('Last name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Last name must be 2-100 characters')
    .matches(/^[a-zA-Z\s'-]+$/).withMessage('Last name contains invalid characters')
    .escape(),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail()
    .custom((value) => {
      const domain = value.split('@')[1];
      if (domain !== (process.env.UNIVERSITY_DOMAIN || 'eastminster.ac.uk')) {
        throw new Error(`Only @${process.env.UNIVERSITY_DOMAIN || 'eastminster.ac.uk'} email addresses are accepted`);
      }
      return true;
    }),

  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
    .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
    .matches(/[0-9]/).withMessage('Password must contain at least one number')
    .matches(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/).withMessage('Password must contain at least one special character'),

  body('confirm_password')
    .notEmpty().withMessage('Please confirm your password')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),

  handleValidationErrors
];

// LOGIN VALIDATION 
const loginValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),

  body('password')
    .notEmpty().withMessage('Password is required'),

  handleValidationErrors
];

// PASSWORD RESET VALIDATION 
const forgotPasswordValidation = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),

  handleValidationErrors
];

const resetPasswordValidation = [
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
    .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
    .matches(/[0-9]/).withMessage('Password must contain at least one number')
    .matches(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/).withMessage('Password must contain at least one special character'),

  body('confirm_password')
    .notEmpty().withMessage('Please confirm your password')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),

  handleValidationErrors
];

//  PROFILE VALIDATION
const profileValidation = [
  body('biography')
    .optional()
    .trim()
    .isLength({ max: 2000 }).withMessage('Biography must be under 2000 characters')
    .escape(),

  body('linkedin_url')
    .optional()
    .trim()
    .isURL({ protocols: ['https'], require_protocol: true }).withMessage('LinkedIn URL must be a valid HTTPS URL'),

  body('phone')
    .optional()
    .trim()
    .matches(/^\+?[\d\s-()]+$/).withMessage('Invalid phone number format'),

  body('current_job_title')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Job title must be under 200 characters')
    .escape(),

  body('current_company')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Company name must be under 200 characters')
    .escape(),

  handleValidationErrors
];

// DEGREE VALIDATION 
const degreeValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Degree title is required')
    .isLength({ max: 255 }).withMessage('Title must be under 255 characters')
    .escape(),

  body('institution')
    .trim()
    .notEmpty().withMessage('Institution is required')
    .isLength({ max: 255 }).withMessage('Institution must be under 255 characters')
    .escape(),

  body('url')
    .optional({ checkFalsy: true })
    .trim()
    .isURL().withMessage('URL must be a valid URL'),

  body('completion_date')
    .optional({ checkFalsy: true })
    .isDate().withMessage('Invalid completion date'),

  handleValidationErrors
];

// CERTIFICATION VALIDATION 
const certificationValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Certification title is required')
    .isLength({ max: 255 }).withMessage('Title must be under 255 characters')
    .escape(),

  body('issuing_organisation')
    .trim()
    .notEmpty().withMessage('Issuing organisation is required')
    .isLength({ max: 255 }).withMessage('Organisation must be under 255 characters')
    .escape(),

  body('url')
    .optional({ checkFalsy: true })
    .trim()
    .isURL().withMessage('URL must be a valid URL'),

  body('completion_date')
    .optional({ checkFalsy: true })
    .isDate().withMessage('Invalid completion date'),

  handleValidationErrors
];

//  LICENCE VALIDATION
const licenceValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Licence title is required')
    .isLength({ max: 255 }).withMessage('Title must be under 255 characters')
    .escape(),

  body('awarding_body')
    .trim()
    .notEmpty().withMessage('Awarding body is required')
    .isLength({ max: 255 }).withMessage('Awarding body must be under 255 characters')
    .escape(),

  body('url')
    .optional({ checkFalsy: true })
    .trim()
    .isURL().withMessage('URL must be a valid URL'),

  body('completion_date')
    .optional({ checkFalsy: true })
    .isDate().withMessage('Invalid completion date'),

  handleValidationErrors
];

// PROFESSIONAL COURSE VALIDATION 
const professionalCourseValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Course title is required')
    .isLength({ max: 255 }).withMessage('Title must be under 255 characters')
    .escape(),

  body('provider')
    .trim()
    .notEmpty().withMessage('Course provider is required')
    .isLength({ max: 255 }).withMessage('Provider must be under 255 characters')
    .escape(),

  body('url')
    .optional({ checkFalsy: true })
    .trim()
    .isURL().withMessage('URL must be a valid URL'),

  body('completion_date')
    .optional({ checkFalsy: true })
    .isDate().withMessage('Invalid completion date'),

  handleValidationErrors
];

// EMPLOYMENT VALIDATION 
const employmentValidation = [
  body('job_title')
    .trim()
    .notEmpty().withMessage('Job title is required')
    .isLength({ max: 255 }).withMessage('Job title must be under 255 characters')
    .escape(),

  body('company')
    .trim()
    .notEmpty().withMessage('Company is required')
    .isLength({ max: 255 }).withMessage('Company must be under 255 characters')
    .escape(),

  body('start_date')
    .notEmpty().withMessage('Start date is required')
    .isDate().withMessage('Invalid start date'),

  body('end_date')
    .optional({ checkFalsy: true })
    .isDate().withMessage('Invalid end date'),

  handleValidationErrors
];

//  BID VALIDATION 
const bidValidation = [
  body('amount')
    .notEmpty().withMessage('Bid amount is required')
    .isFloat({ min: 0.01 }).withMessage('Bid amount must be a positive number')
    .toFloat(),

  handleValidationErrors
];

// API KEY VALIDATION 
const apiKeyValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('API key name is required')
    .isLength({ max: 100 }).withMessage('Name must be under 100 characters')
    .escape(),

  handleValidationErrors
];

export {
  handleValidationErrors,
  registerValidation,
  loginValidation,
  forgotPasswordValidation,
  resetPasswordValidation,
  profileValidation,
  degreeValidation,
  certificationValidation,
  licenceValidation,
  professionalCourseValidation,
  employmentValidation,
  bidValidation,
  apiKeyValidation
};
