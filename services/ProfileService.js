import profileRepository from '../repositories/ProfileRepository.js';

class ProfileService {
  async getFullProfile(userId) {
    const profile = await profileRepository.findFullProfile(userId);
    const degrees = await profileRepository.findDegreesByUserId(userId);
    const certifications = await profileRepository.findCertificationsByUserId(userId);
    const licences = await profileRepository.findLicencesByUserId(userId);
    const courses = await profileRepository.findProfessionalCoursesByUserId(userId);
    const employments = await profileRepository.findEmploymentsByUserId(userId);
    return { profile, degrees, certifications, licences, courses, employments };
  }
  async updateProfile(userId, data) {
    let profile = await profileRepository.findByUserId(userId);
    if (!profile) profile = await profileRepository.createProfile({ user_id: userId, ...data });
    else profile = await profileRepository.updateProfile(userId, data);
    await this.updateProfileCompletionStatus(userId);
    return profile;
  }
  async updateProfileImage(userId, imagePath) { return await profileRepository.updateProfile(userId, { profile_image: imagePath }); }
  async updateProfileCompletionStatus(userId) {
    const profile = await profileRepository.findByUserId(userId);
    const degrees = await profileRepository.findDegreesByUserId(userId);
    const isComplete = !!(profile && profile.biography && profile.linkedin_url && profile.profile_image && degrees.length > 0);
    await profileRepository.updateProfile(userId, { is_profile_complete: isComplete });
    return isComplete;
  }
  async getProfileCompletionDetails(userId) {
    const profile = await profileRepository.findByUserId(userId);
    const degrees = await profileRepository.findDegreesByUserId(userId);
    const certifications = await profileRepository.findCertificationsByUserId(userId);
    const licences = await profileRepository.findLicencesByUserId(userId);
    const courses = await profileRepository.findProfessionalCoursesByUserId(userId);
    const employments = await profileRepository.findEmploymentsByUserId(userId);
    const sections = { biography: !!profile?.biography, linkedin: !!profile?.linkedin_url, profileImage: !!profile?.profile_image, degrees: degrees.length > 0, certifications: certifications.length > 0, licences: licences.length > 0, courses: courses.length > 0, employment: employments.length > 0 };
    const completedCount = Object.values(sections).filter(Boolean).length;
    return { sections, completedCount, totalSections: Object.keys(sections).length, percentage: Math.round((completedCount / Object.keys(sections).length) * 100) };
  }
  async addDegree(userId, data) { return await profileRepository.createDegree({ ...data, user_id: userId }); }
  async getDegrees(userId) { return await profileRepository.findDegreesByUserId(userId); }
  async getDegree(id, userId) { return await profileRepository.findDegreeById(id, userId); }
  async updateDegree(id, userId, data) { return await profileRepository.updateDegree(id, userId, data); }
  async deleteDegree(id, userId) { return await profileRepository.deleteDegree(id, userId); }
  async addCertification(userId, data) { return await profileRepository.createCertification({ ...data, user_id: userId }); }
  async getCertifications(userId) { return await profileRepository.findCertificationsByUserId(userId); }
  async getCertification(id, userId) { return await profileRepository.findCertificationById(id, userId); }
  async updateCertification(id, userId, data) { return await profileRepository.updateCertification(id, userId, data); }
  async deleteCertification(id, userId) { return await profileRepository.deleteCertification(id, userId); }
  async addLicence(userId, data) { return await profileRepository.createLicence({ ...data, user_id: userId }); }
  async getLicences(userId) { return await profileRepository.findLicencesByUserId(userId); }
  async getLicence(id, userId) { return await profileRepository.findLicenceById(id, userId); }
  async updateLicence(id, userId, data) { return await profileRepository.updateLicence(id, userId, data); }
  async deleteLicence(id, userId) { return await profileRepository.deleteLicence(id, userId); }
  async addProfessionalCourse(userId, data) { return await profileRepository.createProfessionalCourse({ ...data, user_id: userId }); }
  async getProfessionalCourses(userId) { return await profileRepository.findProfessionalCoursesByUserId(userId); }
  async getProfessionalCourse(id, userId) { return await profileRepository.findProfessionalCourseById(id, userId); }
  async updateProfessionalCourse(id, userId, data) { return await profileRepository.updateProfessionalCourse(id, userId, data); }
  async deleteProfessionalCourse(id, userId) { return await profileRepository.deleteProfessionalCourse(id, userId); }
  async addEmployment(userId, data) { return await profileRepository.createEmployment({ ...data, user_id: userId }); }
  async getEmployments(userId) { return await profileRepository.findEmploymentsByUserId(userId); }
  async getEmployment(id, userId) { return await profileRepository.findEmploymentById(id, userId); }
  async updateEmployment(id, userId, data) { return await profileRepository.updateEmployment(id, userId, data); }
  async deleteEmployment(id, userId) { return await profileRepository.deleteEmployment(id, userId); }
}

export default new ProfileService();
