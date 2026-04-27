import crypto from 'crypto';
import config from '../config/app.js';
import { CLIENT_PROFILES } from '../config/permissions.js';
import apiKeyRepository from '../repositories/ApiKeyRepository.js';

class ApiKeyService {

  async generateKey(userId, name, clientType = 'ar_app') {
    const rawKey = crypto.randomBytes(32).toString('hex');
    const key = `${config.apiKeyPrefix}${rawKey}`;

    // Look up the permission profile for the chosen client type
    const profile = CLIENT_PROFILES[clientType];
    if (!profile) {
      throw new Error(`Invalid client type: ${clientType}. Choose from: ${Object.keys(CLIENT_PROFILES).join(', ')}`);
    }

    const apiKey = await apiKeyRepository.create({
      user_id: userId,
      key,
      name: name || 'Default API Key',
      client_type: clientType,
      permissions: profile.permissions,
      is_active: true
    });

    return apiKey;
  }

  async validateKey(key) {
    const apiKey = await apiKeyRepository.findByKey(key);
    if (!apiKey) return null;

    if (apiKey.expires_at && new Date(apiKey.expires_at) < new Date()) {
      return null;
    }

    await apiKeyRepository.updateLastUsed(apiKey.id);
    return apiKey;
  }

  
  async logAccess(apiKeyId, logData) {
    return await apiKeyRepository.createLog({
      api_key_id: apiKeyId,
      ...logData
    });
  }

  async getUserKeys(userId) {
    return await apiKeyRepository.findByUserId(userId);
  }

  async getKeyStatistics(keyId) {
    return await apiKeyRepository.getKeyStatistics(keyId);
  }

  async revokeKey(keyId, userId) {
    const result = await apiKeyRepository.revokeKey(keyId, userId);
    if (!result) throw new Error('API key not found or already revoked');
    return result;
  }

  async getKeyLogs(keyId, page = 1) {
    return await apiKeyRepository.findLogsByKeyId(keyId, { page, limit: 50 });
  }
}

export default new ApiKeyService();