import apiKeyService from '../services/ApiKeyService.js';

class DeveloperController {
  /**
   * GET /developer - Developer dashboard
   */
  async getDashboard(req, res) {
    try {
      const keys = await apiKeyService.getUserKeys(req.session.userId);
      res.render('developer/dashboard', {
        title: 'Developer Dashboard',
        apiKeys: keys
      });
    } catch (error) {
      req.flash('error', 'Error loading developer dashboard');
      res.redirect('/profile/dashboard');
    }
  }

  /**
   * POST /developer/keys - Generate new API key
   */
  async generateKey(req, res) {
    try {
      const key = await apiKeyService.generateKey(req.session.userId, req.body.name);
      req.flash('success', `API key generated: ${key.key} — Save this now, it won't be shown again in full.`);
      res.redirect('/developer');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/developer');
    }
  }

  /**
   * POST /developer/keys/:id/revoke - Revoke an API key
   */
  async revokeKey(req, res) {
    try {
      await apiKeyService.revokeKey(parseInt(req.params.id), req.session.userId);
      req.flash('success', 'API key revoked successfully');
      res.redirect('/developer');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/developer');
    }
  }

  /**
   * GET /developer/keys/:id/stats - View key statistics
   */
  async getKeyStatistics(req, res) {
    try {
      const stats = await apiKeyService.getKeyStatistics(parseInt(req.params.id));
      res.render('developer/key-stats', {
        title: 'API Key Statistics',
        stats
      });
    } catch (error) {
      req.flash('error', 'Error loading key statistics');
      res.redirect('/developer');
    }
  }
}

export default new DeveloperController();
