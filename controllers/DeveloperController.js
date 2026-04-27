import apiKeyService from "../services/ApiKeyService.js";
import { CLIENT_PROFILES } from "../config/permissions.js";

class DeveloperController {
  async getDashboard(req, res) {
    try {
      const keys = await apiKeyService.getUserKeys(req.session.userId);
      res.render("developer/dashboard", {
        title: "Developer Dashboard",
        apiKeys: keys,
        clientProfiles: CLIENT_PROFILES,
      });
    } catch (error) {
      req.flash("error", "Error loading developer dashboard");
      res.redirect("/profile/dashboard");
    }
  }

  async generateKey(req, res) {
    try {
      const clientType = req.body.client_type || "ar_app";
      const key = await apiKeyService.generateKey(
        req.session.userId,
        req.body.name,
        clientType
      );
      req.flash(
        "success",
        `API key generated (${clientType}): ${key.key} — Save this now, it won't be shown again in full.`
      );
      res.redirect("/developer");
    } catch (error) {
      req.flash("error", error.message);
      res.redirect("/developer");
    }
  }

  async revokeKey(req, res) {
    try {
      await apiKeyService.revokeKey(
        parseInt(req.params.id),
        req.session.userId
      );
      req.flash("success", "API key revoked successfully");
      res.redirect("/developer");
    } catch (error) {
      req.flash("error", error.message);
      res.redirect("/developer");
    }
  }

  async getKeyStatistics(req, res) {
    try {
      const stats = await apiKeyService.getKeyStatistics(
        parseInt(req.params.id)
      );
      res.render("developer/key-stats", {
        title: "API Key Statistics",
        stats,
      });
    } catch (error) {
      req.flash("error", "Error loading key statistics");
      res.redirect("/developer");
    }
  }
}

export default new DeveloperController();
