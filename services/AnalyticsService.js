import analyticsRepository from '../repositories/AnalyticsRepository.js';

class AnalyticsService {

  async getOverview(filters = {}) {
    return await analyticsRepository.getOverviewStats(filters);
  }

  async getSkillsGap(filters = {}) {
    return await analyticsRepository.getSkillsGapData(filters);
  }

  async getEmploymentBySector(filters = {}) {
    return await analyticsRepository.getEmploymentBySector(filters);
  }

  async getTopJobTitles(filters = {}) {
    return await analyticsRepository.getTopJobTitles(filters);
  }

  async getTopEmployers(limit = 10, filters = {}) {
    return await analyticsRepository.getTopEmployers(limit, filters);
  }

  async getDegreeDistribution(filters = {}) {
    return await analyticsRepository.getDegreeDistribution(filters);
  }

  async getCertificationTrends(filters = {}) {
    return await analyticsRepository.getCertificationTrends(filters);
  }

  async getCourseTrends(filters = {}) {
    return await analyticsRepository.getCourseTrends(filters);
  }

  async getFullDashboard(filters = {}) {
    const [
      overview, skillsGap, employmentSectors, jobTitles,
      topEmployers, degreeDistribution, certTrends, courseTrends
    ] = await Promise.all([
      this.getOverview(filters),
      this.getSkillsGap(filters),
      this.getEmploymentBySector(filters),
      this.getTopJobTitles(filters),
      this.getTopEmployers(10, filters),
      this.getDegreeDistribution(filters),
      this.getCertificationTrends(filters),
      this.getCourseTrends(filters)
    ]);

    return {
      overview, skillsGap, employmentSectors, jobTitles,
      topEmployers, degreeDistribution, certTrends, courseTrends
    };
  }

  async getAlumniDirectory(filters = {}, page = 1, limit = 20) {
    return await analyticsRepository.getAlumniDirectory(filters, page, limit);
  }

  async getExportData(filters = {}) {
    return await analyticsRepository.getExportData(filters);
  }
}

export default new AnalyticsService();