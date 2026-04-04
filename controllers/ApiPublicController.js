import biddingService from '../services/BiddingService.js';
import profileService from '../services/ProfileService.js';
import { sequelize } from '../models/index.js';

class ApiPublicController {
  /** GET /api/v1/health */
  async healthCheck(req, res) {
    try {
      await sequelize.authenticate();
      return res.status(200).json({
        success: true, message: 'Alumni Influencers API is running',
        database: 'connected', timestamp: new Date().toISOString(), version: '1.0.0'
      });
    } catch (e) {
      return res.status(503).json({ success: false, message: 'Database connection failed', timestamp: new Date().toISOString() });
    }
  }

  /** GET /api/v1/alumni-of-the-day */
  async getAlumniOfTheDay(req, res) {
    try {
      const alumniProfile = await biddingService.getAlumniOfTheDay();
      if (!alumniProfile) {
        return res.status(404).json({ success: false, message: 'No Alumni of the Day selected for today' });
      }
      const fullProfile = await profileService.getFullProfile(alumniProfile.user_id);
      return res.status(200).json({
        success: true,
        data: {
          date: alumniProfile.alumni_of_day_date,
          user: { id: alumniProfile.user?.id, firstName: alumniProfile.user?.first_name, lastName: alumniProfile.user?.last_name, email: alumniProfile.user?.email },
          profile: { biography: alumniProfile.biography, linkedinUrl: alumniProfile.linkedin_url, profileImage: alumniProfile.profile_image, currentJobTitle: alumniProfile.current_job_title, currentCompany: alumniProfile.current_company, totalAppearances: alumniProfile.appearance_count },
          degrees: (fullProfile.degrees || []).map(d => ({ title: d.title, institution: d.institution, url: d.url, completionDate: d.completion_date })),
          certifications: (fullProfile.certifications || []).map(c => ({ title: c.title, issuingOrganisation: c.issuing_organisation, url: c.url, completionDate: c.completion_date })),
          licences: (fullProfile.licences || []).map(l => ({ title: l.title, awardingBody: l.awarding_body, url: l.url, completionDate: l.completion_date })),
          professionalCourses: (fullProfile.courses || []).map(c => ({ title: c.title, provider: c.provider, url: c.url, completionDate: c.completion_date })),
          employmentHistory: (fullProfile.employments || []).map(e => ({ jobTitle: e.job_title, company: e.company, startDate: e.start_date, endDate: e.end_date, isCurrent: e.is_current }))
        }
      });
    } catch (e) {
      return res.status(500).json({ success: false, message: 'Internal server error' });
    }
  }
}

export default new ApiPublicController();
