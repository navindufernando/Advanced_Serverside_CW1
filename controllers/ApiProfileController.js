import profileService from '../services/ProfileService.js';

class ApiProfileController {
  /** GET /api/v1/profiles/me */
  async getMyProfile(req, res) {
    try {
      const data = await profileService.getFullProfile(req.user.id);
      return res.status(200).json({ success: true, data });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  /** PUT /api/v1/profiles/me */
  async updateMyProfile(req, res) {
    try {
      const { biography, linkedin_url, phone, current_job_title, current_company } = req.body;
      const profile = await profileService.updateProfile(req.user.id, { biography, linkedin_url, phone, current_job_title, current_company });
      return res.status(200).json({ success: true, message: 'Profile updated', data: profile });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  /** POST /api/v1/profiles/me/image */
  async uploadImage(req, res) {
    try {
      if (!req.file) return res.status(400).json({ success: false, message: 'No image file provided' });
      const imagePath = `/uploads/profiles/${req.file.filename}`;
      await profileService.updateProfileImage(req.user.id, imagePath);
      return res.status(200).json({ success: true, message: 'Image uploaded', data: { imagePath } });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  /** GET /api/v1/profiles/me/completion */
  async getCompletionStatus(req, res) {
    try {
      const completion = await profileService.getProfileCompletionDetails(req.user.id);
      return res.status(200).json({ success: true, data: completion });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  // DEGREES
  async getDegrees(req, res) {
    try {
      const degrees = await profileService.getDegrees(req.user.id);
      return res.status(200).json({ success: true, data: degrees });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }
  async addDegree(req, res) {
    try {
      const degree = await profileService.addDegree(req.user.id, req.body);
      return res.status(201).json({ success: true, message: 'Degree added', data: degree });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async updateDegree(req, res) {
    try {
      const degree = await profileService.updateDegree(req.params.id, req.user.id, req.body);
      if (!degree) return res.status(404).json({ success: false, message: 'Degree not found' });
      return res.status(200).json({ success: true, message: 'Degree updated', data: degree });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async deleteDegree(req, res) {
    try {
      const result = await profileService.deleteDegree(req.params.id, req.user.id);
      if (!result) return res.status(404).json({ success: false, message: 'Degree not found' });
      return res.status(200).json({ success: true, message: 'Degree deleted' });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }

  // CERTIFICATIONS
  async getCertifications(req, res) {
    try { return res.status(200).json({ success: true, data: await profileService.getCertifications(req.user.id) }); }
    catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }
  async addCertification(req, res) {
    try { return res.status(201).json({ success: true, message: 'Certification added', data: await profileService.addCertification(req.user.id, req.body) }); }
    catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async updateCertification(req, res) {
    try {
      const r = await profileService.updateCertification(req.params.id, req.user.id, req.body);
      if (!r) return res.status(404).json({ success: false, message: 'Not found' });
      return res.status(200).json({ success: true, message: 'Updated', data: r });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async deleteCertification(req, res) {
    try {
      const r = await profileService.deleteCertification(req.params.id, req.user.id);
      if (!r) return res.status(404).json({ success: false, message: 'Not found' });
      return res.status(200).json({ success: true, message: 'Deleted' });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }

  // LICENCES
  async getLicences(req, res) {
    try { return res.status(200).json({ success: true, data: await profileService.getLicences(req.user.id) }); }
    catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }
  async addLicence(req, res) {
    try { return res.status(201).json({ success: true, message: 'Licence added', data: await profileService.addLicence(req.user.id, req.body) }); }
    catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async updateLicence(req, res) {
    try {
      const r = await profileService.updateLicence(req.params.id, req.user.id, req.body);
      if (!r) return res.status(404).json({ success: false, message: 'Not found' });
      return res.status(200).json({ success: true, message: 'Updated', data: r });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async deleteLicence(req, res) {
    try {
      const r = await profileService.deleteLicence(req.params.id, req.user.id);
      if (!r) return res.status(404).json({ success: false, message: 'Not found' });
      return res.status(200).json({ success: true, message: 'Deleted' });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }

  // PROFESSIONAL COURSES
  async getCourses(req, res) {
    try { return res.status(200).json({ success: true, data: await profileService.getProfessionalCourses(req.user.id) }); }
    catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }
  async addCourse(req, res) {
    try { return res.status(201).json({ success: true, message: 'Course added', data: await profileService.addProfessionalCourse(req.user.id, req.body) }); }
    catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async updateCourse(req, res) {
    try {
      const r = await profileService.updateProfessionalCourse(req.params.id, req.user.id, req.body);
      if (!r) return res.status(404).json({ success: false, message: 'Not found' });
      return res.status(200).json({ success: true, message: 'Updated', data: r });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async deleteCourse(req, res) {
    try {
      const r = await profileService.deleteProfessionalCourse(req.params.id, req.user.id);
      if (!r) return res.status(404).json({ success: false, message: 'Not found' });
      return res.status(200).json({ success: true, message: 'Deleted' });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }

  // EMPLOYMENT
  async getEmployments(req, res) {
    try { return res.status(200).json({ success: true, data: await profileService.getEmployments(req.user.id) }); }
    catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }
  async addEmployment(req, res) {
    try {
      const data = { ...req.body, is_current: !!req.body.is_current };
      if (data.is_current) data.end_date = null;
      return res.status(201).json({ success: true, message: 'Employment added', data: await profileService.addEmployment(req.user.id, data) });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async updateEmployment(req, res) {
    try {
      const data = { ...req.body, is_current: !!req.body.is_current };
      if (data.is_current) data.end_date = null;
      const r = await profileService.updateEmployment(req.params.id, req.user.id, data);
      if (!r) return res.status(404).json({ success: false, message: 'Not found' });
      return res.status(200).json({ success: true, message: 'Updated', data: r });
    } catch (e) { return res.status(400).json({ success: false, message: e.message }); }
  }
  async deleteEmployment(req, res) {
    try {
      const r = await profileService.deleteEmployment(req.params.id, req.user.id);
      if (!r) return res.status(404).json({ success: false, message: 'Not found' });
      return res.status(200).json({ success: true, message: 'Deleted' });
    } catch (e) { return res.status(500).json({ success: false, message: e.message }); }
  }
}

export default new ApiProfileController();
