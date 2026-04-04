import crypto from 'crypto';
import config from '../config/app.js';
import apiKeyRepository from '../repositories/ApiKeyRepository.js';

class ApiKeyService {
  /**
   * Generate a new API key for a user
   * Creates a cryptographically random key with the platform prefix
   */
  async generateKey(userId, name) {
    const rawKey = crypto.randomBytes(32).toString('hex');
    const key = `${config.apiKeyPrefix}${rawKey}`;

    const apiKey = await apiKeyRepository.create({
      user_id: userId,
      key,
      name: name || 'Default API Key',
      is_active: true
    });

    return apiKey;
  }

  /**
   * Validate an API key and return associated user
   */
  async validateKey(key) {
    const apiKey = await apiKeyRepository.findByKey(key);
    if (!apiKey) return null;

    if (apiKey.expires_at && new Date(apiKey.expires_at) < new Date()) {
      return null;
    }

    await apiKeyRepository.updateLastUsed(apiKey.id);
    return apiKey;
  }

  /**
   * Log an API access
   */
  async logAccess(apiKeyId, logData) {
    return await apiKeyRepository.createLog({
      api_key_id: apiKeyId,
      ...logData
    });
  }

  /**
   * Get all API keys for a user
   */
  async getUserKeys(userId) {
    return await apiKeyRepository.findByUserId(userId);
  }

  /**
   * Get detailed statistics for an API key
   */
  async getKeyStatistics(keyId) {
    return await apiKeyRepository.getKeyStatistics(keyId);
  }

  /**
   * Revoke an API key
   */
  async revokeKey(keyId, userId) {
    const result = await apiKeyRepository.revokeKey(keyId, userId);
    if (!result) {
      throw new Error('API key not found or already revoked');
    }
    return result;
  }

  async getKeyLogs(keyId, page = 1) {
    return await apiKeyRepository.findLogsByKeyId(keyId, { page, limit: 50 });
  }
}

export default new ApiKeyService();
