import analyticsService from '../services/AnalyticsService.js';

// Controller for handling analytics-related API endpoints
class ApiAnalyticsController {

  async getOverview(req, res) {
    try {
      const data = await analyticsService.getOverview(req.query);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  async getSkillsGap(req, res) {
    try {
      const data = await analyticsService.getSkillsGap(req.query);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  async getEmploymentSectors(req, res) {
    try {
      const data = await analyticsService.getEmploymentBySector(req.query);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  async getJobTitles(req, res) {
    try {
      const data = await analyticsService.getTopJobTitles(req.query);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  async getTopEmployers(req, res) {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const data = await analyticsService.getTopEmployers(limit, req.query);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  async getDegreeDistribution(req, res) {
    try {
      const data = await analyticsService.getDegreeDistribution(req.query);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  async getCertificationTrends(req, res) {
    try {
      const data = await analyticsService.getCertificationTrends(req.query);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  async getCourseTrends(req, res) {
    try {
      const data = await analyticsService.getCourseTrends(req.query);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  async getAlumniDirectory(req, res) {
    try {
      const { page = 1, limit = 20, programme, graduationYear, industrySector } = req.query;
      const filters = { programme, graduationYear, industrySector };
      const data = await analyticsService.getAlumniDirectory(filters, parseInt(page), parseInt(limit));
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }
}

export default new ApiAnalyticsController();