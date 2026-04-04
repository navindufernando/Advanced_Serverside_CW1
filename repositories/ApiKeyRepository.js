import { Sequelize } from "sequelize";
import { ApiKey, ApiLog, User } from '../models/index.js';
import { Op } from 'sequelize';

class ApiKeyRepository {

  async create(keyData) {
    return await ApiKey.create(keyData);
  }

  async findByKey(key) {
    return await ApiKey.findOne({
      where: { key, is_active: true },
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'email', 'first_name', 'last_name', 'role']
      }]
    });
  }

  async findById(id) {
    return await ApiKey.findByPk(id);
  }

  async findByUserId(userId) {
    return await ApiKey.findAll({
      where: { user_id: userId },
      order: [['created_at', 'DESC']]
    });
  }

  async revokeKey(id, userId) {
    const key = await ApiKey.findOne({ where: { id, user_id: userId } });
    if (!key) return null;
    return await key.update({ is_active: false, revoked_at: new Date() });
  }

  async updateLastUsed(id) {
    return await ApiKey.update(
      {
        last_used_at: new Date(),
        usage_count: Sequelize.literal('usage_count + 1')
      },
      { where: { id } }
    );
  }

  async getKeyStatistics(keyId) {
    const key = await ApiKey.findByPk(keyId, {
      attributes: ['id', 'name', 'key', 'is_active', 'usage_count', 'last_used_at', 'created_at']
    });

    // Get recent logs
    const recentLogs = await ApiLog.findAll({
      where: { api_key_id: keyId },
      order: [['created_at', 'DESC']],
      limit: 50
    });

    // Get endpoint breakdown
    const endpointStats = await ApiLog.findAll({
      where: { api_key_id: keyId },
      attributes: [
        'endpoint',
        'method',
        [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
      ],
      group: ['endpoint', 'method'],
      order: [[Sequelize.literal('count'), 'DESC']]
    });

    return { key, recentLogs, endpointStats };
  }

  async createLog(logData) {
    return await ApiLog.create(logData);
  }

  async findLogsByKeyId(keyId, options = {}) {
    const { page = 1, limit = 50 } = options;
    return await ApiLog.findAndCountAll({
      where: { api_key_id: keyId },
      order: [['created_at', 'DESC']],
      limit,
      offset: (page - 1) * limit
    });
  }
}

export default new ApiKeyRepository();
