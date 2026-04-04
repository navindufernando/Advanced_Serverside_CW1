import profileService from '../services/ProfileService.js';

class ProfileController {
  // DASHBOARD 

  /**
   * GET /profile/dashboard - Main dashboard
   */
  async getDashboard(req, res) {
    try {
      const userId = req.session.userId;
      const fullProfile = await profileService.getFullProfile(userId);
      const completion = await profileService.getProfileCompletionDetails(userId);

      res.render('profile/dashboard', {
        title: 'Dashboard',
        ...fullProfile,
        completion
      });
    } catch (error) {
      req.flash('error', 'Error loading dashboard');
      res.redirect('/');
    }
  }

  // PROFILE EDIT 

  /**
   * GET /profile/edit - Edit basic profile info
   */
  async getEditProfile(req, res) {
    try {
      const userId = req.session.userId;
      const fullProfile = await profileService.getFullProfile(userId);

      res.render('profile/edit', {
        title: 'Edit Profile',
        ...fullProfile,
        formData: req.flash('formData')[0] || {}
      });
    } catch (error) {
      req.flash('error', 'Error loading profile');
      res.redirect('/profile/dashboard');
    }
  }

  /**
   * POST /profile/edit - Update basic profile info
   */
  async postEditProfile(req, res) {
    try {
      const userId = req.session.userId;
      const { biography, linkedin_url, phone, current_job_title, current_company } = req.body;

      await profileService.updateProfile(userId, {
        biography, linkedin_url, phone, current_job_title, current_company
      });

      req.flash('success', 'Profile updated successfully');
      res.redirect('/profile/dashboard');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/edit');
    }
  }

  /**
   * POST /profile/upload-image - Upload profile image
   */
  async postUploadImage(req, res) {
    try {
      if (!req.file) {
        req.flash('error', 'Please select an image to upload');
        return res.redirect('/profile/edit');
      }

      const imagePath = `/uploads/profiles/${req.file.filename}`;
      await profileService.updateProfileImage(req.session.userId, imagePath);

      req.flash('success', 'Profile image uploaded successfully');
      res.redirect('/profile/edit');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/edit');
    }
  }

  /**
   * GET /profile/completion - View profile completion status
   */
  async getCompletionStatus(req, res) {
    try {
      const completion = await profileService.getProfileCompletionDetails(req.session.userId);
      res.render('profile/completion', {
        title: 'Profile Completion',
        completion
      });
    } catch (error) {
      req.flash('error', 'Error loading completion status');
      res.redirect('/profile/dashboard');
    }
  }

  // DEGREES

  async getDegrees(req, res) {
    try {
      const degrees = await profileService.getDegrees(req.session.userId);
      res.render('profile/degrees', { title: 'My Degrees', degrees });
    } catch (error) {
      req.flash('error', 'Error loading degrees');
      res.redirect('/profile/dashboard');
    }
  }

  async getAddDegree(req, res) {
    res.render('profile/degree-form', {
      title: 'Add Degree',
      degree: null,
      formData: req.flash('formData')[0] || {},
      action: '/profile/degrees'
    });
  }

  async postAddDegree(req, res) {
    try {
      await profileService.addDegree(req.session.userId, req.body);
      req.flash('success', 'Degree added successfully');
      res.redirect('/profile/degrees');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/degrees/add');
    }
  }

  async getEditDegree(req, res) {
    try {
      const degree = await profileService.getDegree(req.params.id, req.session.userId);
      if (!degree) {
        req.flash('error', 'Degree not found');
        return res.redirect('/profile/degrees');
      }
      res.render('profile/degree-form', {
        title: 'Edit Degree',
        degree,
        formData: {},
        action: `/profile/degrees/${degree.id}`
      });
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/degrees');
    }
  }

  async postEditDegree(req, res) {
    try {
      await profileService.updateDegree(req.params.id, req.session.userId, req.body);
      req.flash('success', 'Degree updated successfully');
      res.redirect('/profile/degrees');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect(`/profile/degrees/${req.params.id}/edit`);
    }
  }

  async deleteDegree(req, res) {
    try {
      await profileService.deleteDegree(req.params.id, req.session.userId);
      req.flash('success', 'Degree deleted successfully');
      res.redirect('/profile/degrees');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/degrees');
    }
  }

  // CERTIFICATIONS

  async getCertifications(req, res) {
    try {
      const certifications = await profileService.getCertifications(req.session.userId);
      res.render('profile/certifications', { title: 'My Certifications', certifications });
    } catch (error) {
      req.flash('error', 'Error loading certifications');
      res.redirect('/profile/dashboard');
    }
  }

  async getAddCertification(req, res) {
    res.render('profile/certification-form', {
      title: 'Add Certification', item: null, formData: req.flash('formData')[0] || {},
      action: '/profile/certifications'
    });
  }

  async postAddCertification(req, res) {
    try {
      await profileService.addCertification(req.session.userId, req.body);
      req.flash('success', 'Certification added successfully');
      res.redirect('/profile/certifications');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/certifications/add');
    }
  }

  async getEditCertification(req, res) {
    try {
      const item = await profileService.getCertification(req.params.id, req.session.userId);
      if (!item) { req.flash('error', 'Not found'); return res.redirect('/profile/certifications'); }
      res.render('profile/certification-form', {
        title: 'Edit Certification', item, formData: {},
        action: `/profile/certifications/${item.id}`
      });
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/certifications');
    }
  }

  async postEditCertification(req, res) {
    try {
      await profileService.updateCertification(req.params.id, req.session.userId, req.body);
      req.flash('success', 'Certification updated');
      res.redirect('/profile/certifications');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect(`/profile/certifications/${req.params.id}/edit`);
    }
  }

  async deleteCertification(req, res) {
    try {
      await profileService.deleteCertification(req.params.id, req.session.userId);
      req.flash('success', 'Certification deleted');
      res.redirect('/profile/certifications');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/certifications');
    }
  }

  // LICENCES

  async getLicences(req, res) {
    try {
      const licences = await profileService.getLicences(req.session.userId);
      res.render('profile/licences', { title: 'My Licences', licences });
    } catch (error) {
      req.flash('error', 'Error loading licences');
      res.redirect('/profile/dashboard');
    }
  }

  async getAddLicence(req, res) {
    res.render('profile/licence-form', {
      title: 'Add Licence', item: null, formData: req.flash('formData')[0] || {},
      action: '/profile/licences'
    });
  }

  async postAddLicence(req, res) {
    try {
      await profileService.addLicence(req.session.userId, req.body);
      req.flash('success', 'Licence added successfully');
      res.redirect('/profile/licences');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/licences/add');
    }
  }

  async getEditLicence(req, res) {
    try {
      const item = await profileService.getLicence(req.params.id, req.session.userId);
      if (!item) { req.flash('error', 'Not found'); return res.redirect('/profile/licences'); }
      res.render('profile/licence-form', {
        title: 'Edit Licence', item, formData: {},
        action: `/profile/licences/${item.id}`
      });
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/licences');
    }
  }

  async postEditLicence(req, res) {
    try {
      await profileService.updateLicence(req.params.id, req.session.userId, req.body);
      req.flash('success', 'Licence updated');
      res.redirect('/profile/licences');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect(`/profile/licences/${req.params.id}/edit`);
    }
  }

  async deleteLicence(req, res) {
    try {
      await profileService.deleteLicence(req.params.id, req.session.userId);
      req.flash('success', 'Licence deleted');
      res.redirect('/profile/licences');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/licences');
    }
  }

  // PROFESSIONAL COURSES

  async getCourses(req, res) {
    try {
      const courses = await profileService.getProfessionalCourses(req.session.userId);
      res.render('profile/courses', { title: 'My Professional Courses', courses });
    } catch (error) {
      req.flash('error', 'Error loading courses');
      res.redirect('/profile/dashboard');
    }
  }

  async getAddCourse(req, res) {
    res.render('profile/course-form', {
      title: 'Add Course', item: null, formData: req.flash('formData')[0] || {},
      action: '/profile/courses'
    });
  }

  async postAddCourse(req, res) {
    try {
      await profileService.addProfessionalCourse(req.session.userId, req.body);
      req.flash('success', 'Course added successfully');
      res.redirect('/profile/courses');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/courses/add');
    }
  }

  async getEditCourse(req, res) {
    try {
      const item = await profileService.getProfessionalCourse(req.params.id, req.session.userId);
      if (!item) { req.flash('error', 'Not found'); return res.redirect('/profile/courses'); }
      res.render('profile/course-form', {
        title: 'Edit Course', item, formData: {},
        action: `/profile/courses/${item.id}`
      });
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/courses');
    }
  }

  async postEditCourse(req, res) {
    try {
      await profileService.updateProfessionalCourse(req.params.id, req.session.userId, req.body);
      req.flash('success', 'Course updated');
      res.redirect('/profile/courses');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect(`/profile/courses/${req.params.id}/edit`);
    }
  }

  async deleteCourse(req, res) {
    try {
      await profileService.deleteProfessionalCourse(req.params.id, req.session.userId);
      req.flash('success', 'Course deleted');
      res.redirect('/profile/courses');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/courses');
    }
  }

  // EMPLOYMENT

  async getEmployments(req, res) {
    try {
      const employments = await profileService.getEmployments(req.session.userId);
      res.render('profile/employments', { title: 'Employment History', employments });
    } catch (error) {
      req.flash('error', 'Error loading employment history');
      res.redirect('/profile/dashboard');
    }
  }

  async getAddEmployment(req, res) {
    res.render('profile/employment-form', {
      title: 'Add Employment', item: null, formData: req.flash('formData')[0] || {},
      action: '/profile/employments'
    });
  }

  async postAddEmployment(req, res) {
    try {
      const data = { ...req.body, is_current: !!req.body.is_current };
      if (data.is_current) data.end_date = null;
      await profileService.addEmployment(req.session.userId, data);
      req.flash('success', 'Employment added successfully');
      res.redirect('/profile/employments');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/employments/add');
    }
  }

  async getEditEmployment(req, res) {
    try {
      const item = await profileService.getEmployment(req.params.id, req.session.userId);
      if (!item) { req.flash('error', 'Not found'); return res.redirect('/profile/employments'); }
      res.render('profile/employment-form', {
        title: 'Edit Employment', item, formData: {},
        action: `/profile/employments/${item.id}`
      });
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/employments');
    }
  }

  async postEditEmployment(req, res) {
    try {
      const data = { ...req.body, is_current: !!req.body.is_current };
      if (data.is_current) data.end_date = null;
      await profileService.updateEmployment(req.params.id, req.session.userId, data);
      req.flash('success', 'Employment updated');
      res.redirect('/profile/employments');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect(`/profile/employments/${req.params.id}/edit`);
    }
  }

  async deleteEmployment(req, res) {
    try {
      await profileService.deleteEmployment(req.params.id, req.session.userId);
      req.flash('success', 'Employment deleted');
      res.redirect('/profile/employments');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/profile/employments');
    }
  }
}

export default new ProfileController();
