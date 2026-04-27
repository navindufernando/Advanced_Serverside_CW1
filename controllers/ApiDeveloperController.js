import apiKeyService from '../services/ApiKeyService.js';
import { CLIENT_PROFILES } from '../config/permissions.js';

class ApiDeveloperController {
  async listKeys(req, res) {
    try {
      const keys = await apiKeyService.getUserKeys(req.user.id);
      return res.status(200).json({ success: true, data: keys });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }

  async generateKey(req, res) {
    try {
      const clientType = req.body.client_type || 'ar_app';
      const key = await apiKeyService.generateKey(req.user.id, req.body.name, clientType);
      return res.status(201).json({
        success: true,
        message: 'API key generated. Save it now — the full key is only shown once.',
        data: {
          id: key.id,
          name: key.name,
          key: key.key,
          client_type: key.client_type,
          permissions: key.permissions
        }
      });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }

  async getKeyStats(req, res) {
    try {
      const stats = await apiKeyService.getKeyStatistics(parseInt(req.params.id));
      return res.status(200).json({ success: true, data: stats });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }

  async revokeKey(req, res) {
    try {
      await apiKeyService.revokeKey(parseInt(req.params.id), req.user.id);
      return res.status(200).json({ success: true, message: 'API key revoked' });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
}

export default new ApiDeveloperController();