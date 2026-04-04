import { Sequelize } from "sequelize";
import { Profile, Degree, Certification, Licence, ProfessionalCourse, Employment, User } from '../models/index.js';

class ProfileRepository {

  async createProfile(profileData) {
    return await Profile.create(profileData);
  }

  async findByUserId(userId) {
    return await Profile.findOne({ where: { user_id: userId } });
  }

  async updateProfile(userId, updateData) {
    const profile = await Profile.findOne({ where: { user_id: userId } });
    if (!profile) return null;
    return await profile.update(updateData);
  }

  async findFullProfile(userId) {
    return await Profile.findOne({
      where: { user_id: userId },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'email', 'first_name', 'last_name', 'role', 'created_at']
        }
      ]
    });
  }

  async findAlumniOfTheDay() {
    const today = new Date().toISOString().split('T')[0];
    return await Profile.findOne({
      where: {
        is_alumni_of_the_day: true,
        alumni_of_day_date: today
      },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'email', 'first_name', 'last_name']
        }
      ]
    });
  }

  async resetAlumniOfTheDay() {
    return await Profile.update(
      { is_alumni_of_the_day: false },
      { where: { is_alumni_of_the_day: true } }
    );
  }

  async setAlumniOfTheDay(userId) {
    return await Profile.update(
      {
        is_alumni_of_the_day: true,
        alumni_of_day_date: new Date().toISOString().split('T')[0],
        appearance_count: Sequelize.literal('appearance_count + 1'),
        monthly_appearance_count: Sequelize.literal('monthly_appearance_count + 1')
      },
      { where: { user_id: userId } }
    );
  }

  async resetMonthlyAppearanceCounts() {
    return await Profile.update(
      {
        monthly_appearance_count: 0,
        last_appearance_reset: new Date().toISOString().split('T')[0],
        attended_university_event: false
      },
      { where: {} }
    );
  }

  async getMonthlyAppearanceCount(userId) {
    const profile = await Profile.findOne({
      where: { user_id: userId },
      attributes: ['monthly_appearance_count', 'attended_university_event']
    });
    return profile;
  }

  async createDegree(data) {
    return await Degree.create(data);
  }

  async findDegreesByUserId(userId) {
    return await Degree.findAll({ where: { user_id: userId }, order: [['completion_date', 'DESC']] });
  }

  async findDegreeById(id, userId) {
    return await Degree.findOne({ where: { id, user_id: userId } });
  }

  async updateDegree(id, userId, data) {
    const degree = await Degree.findOne({ where: { id, user_id: userId } });
    if (!degree) return null;
    return await degree.update(data);
  }

  async deleteDegree(id, userId) {
    return await Degree.destroy({ where: { id, user_id: userId } });
  }

  async createCertification(data) {
    return await Certification.create(data);
  }

  async findCertificationsByUserId(userId) {
    return await Certification.findAll({ where: { user_id: userId }, order: [['completion_date', 'DESC']] });
  }

  async findCertificationById(id, userId) {
    return await Certification.findOne({ where: { id, user_id: userId } });
  }

  async updateCertification(id, userId, data) {
    const cert = await Certification.findOne({ where: { id, user_id: userId } });
    if (!cert) return null;
    return await cert.update(data);
  }

  async deleteCertification(id, userId) {
    return await Certification.destroy({ where: { id, user_id: userId } });
  }

  async createLicence(data) {
    return await Licence.create(data);
  }

  async findLicencesByUserId(userId) {
    return await Licence.findAll({ where: { user_id: userId }, order: [['completion_date', 'DESC']] });
  }

  async findLicenceById(id, userId) {
    return await Licence.findOne({ where: { id, user_id: userId } });
  }

  async updateLicence(id, userId, data) {
    const licence = await Licence.findOne({ where: { id, user_id: userId } });
    if (!licence) return null;
    return await licence.update(data);
  }

  async deleteLicence(id, userId) {
    return await Licence.destroy({ where: { id, user_id: userId } });
  }

  async createProfessionalCourse(data) {
    return await ProfessionalCourse.create(data);
  }

  async findProfessionalCoursesByUserId(userId) {
    return await ProfessionalCourse.findAll({ where: { user_id: userId }, order: [['completion_date', 'DESC']] });
  }

  async findProfessionalCourseById(id, userId) {
    return await ProfessionalCourse.findOne({ where: { id, user_id: userId } });
  }

  async updateProfessionalCourse(id, userId, data) {
    const course = await ProfessionalCourse.findOne({ where: { id, user_id: userId } });
    if (!course) return null;
    return await course.update(data);
  }

  async deleteProfessionalCourse(id, userId) {
    return await ProfessionalCourse.destroy({ where: { id, user_id: userId } });
  }

  async createEmployment(data) {
    return await Employment.create(data);
  }

  async findEmploymentsByUserId(userId) {
    return await Employment.findAll({ where: { user_id: userId }, order: [['start_date', 'DESC']] });
  }

  async findEmploymentById(id, userId) {
    return await Employment.findOne({ where: { id, user_id: userId } });
  }

  async updateEmployment(id, userId, data) {
    const emp = await Employment.findOne({ where: { id, user_id: userId } });
    if (!emp) return null;
    return await emp.update(data);
  }

  async deleteEmployment(id, userId) {
    return await Employment.destroy({ where: { id, user_id: userId } });
  }
}

export default new ProfileRepository();
