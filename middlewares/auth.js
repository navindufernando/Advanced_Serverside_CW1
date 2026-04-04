import jwt from 'jsonwebtoken';
import config from '../config/app.js';

/**
 * Generate a JWT token for a user and called after successful login
 */
export const generateToken = (user) => {
  const payload = {
    userId: user.id,
    email: user.email,
    firstName: user.first_name,
    lastName: user.last_name,
    role: user.role
  };

  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
    issuer: 'alumni-influencers-platform',
    subject: String(user.id)
  });
};

/**
 * Set JWT token as httpOnly cookie
 */
export const setTokenCookie = (res, token) => {
  res.cookie(config.jwt.cookieName, token, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000,
    path: '/'
  });
};

/**
 * Clear the JWT cookie (logout)
 */
export const clearTokenCookie = (res) => {
  res.clearCookie(config.jwt.cookieName, {
    httpOnly: true,
    secure: config.nodeEnv === 'production',
    sameSite: 'lax',
    path: '/'
  });
};

export const extractUser = async (req, res, next) => {
  try {
    const token = req.cookies[config.jwt.cookieName];

    if (token) {
      const decoded = jwt.verify(token, config.jwt.secret, {
        issuer: 'alumni-influencers-platform'
      });

      req.user = {
        id: decoded.userId,
        email: decoded.email,
        firstName: decoded.firstName,
        lastName: decoded.lastName,
        role: decoded.role
      };

      // Also populate session for flash messages compatibility
      if (req.session) {
        req.session.userId = decoded.userId;
        req.session.userEmail = decoded.email;
        req.session.userFirstName = decoded.firstName;
        req.session.userLastName = decoded.lastName;
        req.session.userRole = decoded.role;
      }
    }
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      console.log('JWT expired — session reset after 24h');
      clearTokenCookie(res);
    } else if (error.name === 'JsonWebTokenError') {
      console.log('Invalid JWT detected — clearing cookie');
      clearTokenCookie(res);
    }
    req.user = null;
  }

  res.locals.isAuthenticated = !!req.user;
  res.locals.currentUser = req.user || null;
  next();
};

/**
 * Require authentication and redirects to login for web routes
 */
export const isAuthenticated = (req, res, next) => {
  if (req.user) return next();
  req.flash('error', 'Please log in to access this page');
  return res.redirect('/auth/login');
};

/**
 * Require user is NOT authenticated for login/register pages
 */
export const isNotAuthenticated = (req, res, next) => {
  if (req.user) return res.redirect('/profile/dashboard');
  return next();
};

/**
 * Role-based access control
 */
export const hasRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      req.flash('error', 'Please log in');
      return res.redirect('/auth/login');
    }
    if (!roles.includes(req.user.role)) {
      req.flash('error', 'You do not have permission');
      return res.status(403).redirect('/profile/dashboard');
    }
    return next();
  };
};

/**
 * Attach user to view locals
 */
export const attachUserToLocals = (req, res, next) => {
  res.locals.isAuthenticated = !!req.user;
  res.locals.currentUser = req.user || null;
  next();
};


export const verifyJwt = (req, res, next) => {
  // If extractUser already found user from cookie, proceed
  if (req.user) return next();

  // Also check Authorization header for API clients (Postman, curl, etc.)
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    try {
      const decoded = jwt.verify(authHeader.split(' ')[1], config.jwt.secret, {
        issuer: 'alumni-influencers-platform'
      });

      req.user = {
        id: decoded.userId,
        email: decoded.email,
        firstName: decoded.firstName,
        lastName: decoded.lastName,
        role: decoded.role
      };

      return next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }
  }

  return res.status(401).json({
    success: false,
    message: 'Authentication required. Send JWT as Bearer token or login first.'
  });
};
