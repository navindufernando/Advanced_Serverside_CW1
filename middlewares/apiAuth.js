import apiKeyService from '../services/ApiKeyService.js';
import { hasPermission } from '../config/permissions.js';

export const authenticateApiKey = async (req, res, next) => {
  const startTime = Date.now();

  try {
    // Extract Bearer token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required. Provide API key as: Authorization: Bearer <your_api_key>'
      });
    }

    const apiKey = authHeader.split(' ')[1];
    if (!apiKey) {
      return res.status(401).json({ 
        success: false, 
        error: 'API key is required' });
    }

    // Validate the API key and retrieve associated permissions
    const keyRecord = await apiKeyService.validateKey(apiKey);
    if (!keyRecord) {
      return res.status(401).json({ 
        success: false, error: 'Invalid or expired API key' 
      });
    }

    // Attach API key info and permissions to the request object
    req.apiKey = keyRecord;
    req.apiKeyId = keyRecord.id;
    req.apiPermissions = keyRecord.permissions || [];

    // Log access asynchronously after the response completes
    res.on('finish', async () => {
      try {
        await apiKeyService.logAccess(keyRecord.id, {
          endpoint: req.originalUrl,
          method: req.method,
          ip_address: req.ip,
          user_agent: req.headers['user-agent'],
          response_status: res.statusCode,
          response_time_ms: Date.now() - startTime
        });
      } catch (logError) {
        console.error('API log error:', logError.message);
      }
    });

    next();
  } catch (error) {
    console.error('API authentication error:', error.message);
    return res.status(500).json({ 
      success: false, 
      error: 'Authentication service error' 
    });
  }
};

// Middleware to check if the API key has the required permissions for the endpoint
export const requirePermission = (...requiredPermissions) => {
  return (req, res, next) => {
    const granted = req.apiPermissions || [];

    if (!hasPermission(granted, requiredPermissions)) {
      return res.status(403).json({
        success: false,
        error: 'Insufficient permissions',
        required: requiredPermissions,
        granted: granted,
        message: `This API key does not have the required scope. Needed: ${requiredPermissions.join(' or ')}`
      });
    }

    next();
  };
};