import apiKeyService from '../services/ApiKeyService.js';

class ApiDeveloperController {
  /** GET /api/v1/developer/keys */
  async listKeys(req, res) {
    try {
      const keys = await apiKeyService.getUserKeys(req.user.id);
      return res.status(200).json({ success: true, data: keys });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }

  /** POST /api/v1/developer/keys */
  async generateKey(req, res) {
    try {
      const key = await apiKeyService.generateKey(req.user.id, req.body.name);
      return res.status(201).json({
        success: true,
        message: 'API key generated. Save it now — the full key is only shown once.',
        data: { id: key.id, name: key.name, key: key.key }
      });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }

  /** GET /api/v1/developer/keys/:id/stats */
  async getKeyStats(req, res) {
    try {
      const stats = await apiKeyService.getKeyStatistics(parseInt(req.params.id));
      return res.status(200).json({ success: true, data: stats });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }

  /** POST /api/v1/developer/keys/:id/revoke */
  async revokeKey(req, res) {
    try {
      await apiKeyService.revokeKey(parseInt(req.params.id), req.user.id);
      return res.status(200).json({ success: true, message: 'API key revoked' });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
}

export default new ApiDeveloperController();
