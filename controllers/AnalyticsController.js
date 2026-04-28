import analyticsService from '../services/AnalyticsService.js';

// Controller for analytics-related routes
class AnalyticsController {

  async getDashboard(req, res) {
    try {
      const filters = {
        programme: req.query.programme || '',
        graduationYear: req.query.graduationYear || '',
        industrySector: req.query.industrySector || ''
      };

      const dashboardData = await analyticsService.getFullDashboard(filters);

      res.render('analytics/dashboard', {
        title: 'Analytics Dashboard',
        ...dashboardData,
        filters
      });
    } catch (error) {
      console.error('Dashboard error:', error);
      req.flash('error', 'Error loading analytics dashboard');
      res.redirect('/profile/dashboard');
    }
  }

  async getSkillsGap(req, res) {
    try {
      const filters = req.query;
      const skillsGap = await analyticsService.getSkillsGap(filters);
      const certTrends = await analyticsService.getCertificationTrends(filters);
      const courseTrends = await analyticsService.getCourseTrends(filters);

      res.render('analytics/skills-gap', {
        title: 'Skills Gap Analysis',
        skillsGap,
        certTrends,
        courseTrends,
        filters
      });
    } catch (error) {
      req.flash('error', 'Error loading skills gap analysis');
      res.redirect('/analytics/dashboard');
    }
  }

  async getEmployment(req, res) {
    try {
      const filters = req.query;
      const [employmentSectors, jobTitles, topEmployers] = await Promise.all([
        analyticsService.getEmploymentBySector(filters),
        analyticsService.getTopJobTitles(filters),
        analyticsService.getTopEmployers(10, filters)
      ]);

      res.render('analytics/employment', {
        title: 'Employment Analytics',
        employmentSectors,
        jobTitles,
        topEmployers,
        filters
      });
    } catch (error) {
      req.flash('error', 'Error loading employment analytics');
      res.redirect('/analytics/dashboard');
    }
  }

  async getAlumniDirectory(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const filters = {
        programme: req.query.programme || '',
        graduationYear: req.query.graduationYear || '',
        industrySector: req.query.industrySector || ''
      };

      const directory = await analyticsService.getAlumniDirectory(filters, page);

      res.render('analytics/alumni-directory', {
        title: 'Alumni Directory',
        ...directory,
        filters
      });
    } catch (error) {
      req.flash('error', 'Error loading alumni directory');
      res.redirect('/analytics/dashboard');
    }
  }

  async getExportPage(req, res) {
    try {
      const overview = await analyticsService.getOverview();
      res.render('analytics/export', {
        title: 'Export Reports',
        overview
      });
    } catch (error) {
      req.flash('error', 'Error loading export page');
      res.redirect('/analytics/dashboard');
    }
  }
}

export default new AnalyticsController();