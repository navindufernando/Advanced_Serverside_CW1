import { Sequelize, Op } from "sequelize";
import {
  sequelize,
  User,
  Profile,
  Degree,
  Certification,
  Licence,
  ProfessionalCourse,
  Employment,
} from "../models/index.js";

class AnalyticsRepository {
  async _getFilteredUserIds(filters = {}) {
    if (!filters.programme && !filters.graduationYear) {
      return null;
    }

    const where = {};
    if (filters.programme) {
      where.title = { [Op.like]: `%${filters.programme}%` };
    }
    if (filters.graduationYear) {
      where.completion_date = {
        [Op.between]: [
          `${filters.graduationYear}-01-01`,
          `${filters.graduationYear}-12-31`,
        ],
      };
    }

    const degrees = await Degree.findAll({
      where,
      attributes: ["user_id"],
      raw: true,
    });

    return [...new Set(degrees.map((d) => d.user_id))];
  }

  _buildDegreeFilter(filters = {}) {
    const where = {};
    if (filters.programme) {
      where.title = { [Op.like]: `%${filters.programme}%` };
    }
    if (filters.graduationYear) {
      where.completion_date = {
        [Op.between]: [
          `${filters.graduationYear}-01-01`,
          `${filters.graduationYear}-12-31`,
        ],
      };
    }
    return where;
  }

  _buildEmploymentFilter(filters = {}) {
    const where = {};
    if (filters.industrySector) {
      where[Op.or] = [
        { company: { [Op.like]: `%${filters.industrySector}%` } },
        { job_title: { [Op.like]: `%${filters.industrySector}%` } },
      ];
    }
    return where;
  }

  async getOverviewStats(filters = {}) {
    const filteredIds = await this._getFilteredUserIds(filters);

    const userWhere = { role: "alumni", is_email_verified: true };
    if (filteredIds !== null) userWhere.id = { [Op.in]: filteredIds };

    const subWhere =
      filteredIds !== null ? { user_id: { [Op.in]: filteredIds } } : {};

    const profileWhere = { is_profile_complete: true };
    if (filteredIds !== null) profileWhere.user_id = { [Op.in]: filteredIds };

    const totalAlumni = await User.count({ where: userWhere });
    const totalDegrees = await Degree.count({ where: subWhere });
    const totalCertifications = await Certification.count({ where: subWhere });
    const totalLicences = await Licence.count({ where: subWhere });
    const totalCourses = await ProfessionalCourse.count({ where: subWhere });
    const totalEmployments = await Employment.count({ where: subWhere });
    const completeProfiles = await Profile.count({ where: profileWhere });

    return {
      totalAlumni,
      totalDegrees,
      totalCertifications,
      totalLicences,
      totalCourses,
      totalEmployments,
      completeProfiles,
      profileCompletionRate:
        totalAlumni > 0
          ? Math.round((completeProfiles / totalAlumni) * 100)
          : 0,
    };
  }

  async getSkillsGapData(filters = {}) {
    const filteredIds = await this._getFilteredUserIds(filters);
    const subWhere =
      filteredIds !== null ? { user_id: { [Op.in]: filteredIds } } : {};

    const certifications = await Certification.findAll({
      attributes: [
        "title",
        [Sequelize.fn("COUNT", Sequelize.col("Certification.id")), "count"],
      ],
      where: subWhere,
      group: ["title"],
      order: [[Sequelize.literal("count"), "DESC"]],
      limit: 15,
      raw: true,
    });

    const courses = await ProfessionalCourse.findAll({
      attributes: [
        "title",
        [
          Sequelize.fn("COUNT", Sequelize.col("ProfessionalCourse.id")),
          "count",
        ],
      ],
      where: subWhere,
      group: ["title"],
      order: [[Sequelize.literal("count"), "DESC"]],
      limit: 15,
      raw: true,
    });

    const licences = await Licence.findAll({
      attributes: [
        "title",
        [Sequelize.fn("COUNT", Sequelize.col("Licence.id")), "count"],
      ],
      where: subWhere,
      group: ["title"],
      order: [[Sequelize.literal("count"), "DESC"]],
      limit: 10,
      raw: true,
    });

    return { certifications, courses, licences };
  }

  async getEmploymentBySector(filters = {}) {
    const filteredIds = await this._getFilteredUserIds(filters);
    const subWhere =
      filteredIds !== null ? { user_id: { [Op.in]: filteredIds } } : {};

    return await Employment.findAll({
      attributes: [
        "company",
        [Sequelize.fn("COUNT", Sequelize.col("Employment.id")), "count"],
      ],
      where: subWhere,
      group: ["company"],
      order: [[Sequelize.literal("count"), "DESC"]],
      limit: 20,
      raw: true,
    });
  }

  async getTopJobTitles(filters = {}) {
    const filteredIds = await this._getFilteredUserIds(filters);
    const where = { is_current: true };
    if (filteredIds !== null) where.user_id = { [Op.in]: filteredIds };

    return await Employment.findAll({
      attributes: [
        "job_title",
        [Sequelize.fn("COUNT", Sequelize.col("Employment.id")), "count"],
      ],
      where,
      group: ["job_title"],
      order: [[Sequelize.literal("count"), "DESC"]],
      limit: 15,
      raw: true,
    });
  }

  async getTopEmployers(limit = 10, filters = {}) {
    const filteredIds = await this._getFilteredUserIds(filters);
    const where = { is_current: true };
    if (filteredIds !== null) where.user_id = { [Op.in]: filteredIds };

    return await Employment.findAll({
      attributes: [
        "company",
        [
          Sequelize.fn("COUNT", Sequelize.col("Employment.id")),
          "employeeCount",
        ],
      ],
      where,
      group: ["company"],
      order: [[Sequelize.literal("employeeCount"), "DESC"]],
      limit,
      raw: true,
    });
  }

  async getDegreeDistribution(filters = {}) {
    const filteredIds = await this._getFilteredUserIds(filters);
    const subWhere =
      filteredIds !== null ? { user_id: { [Op.in]: filteredIds } } : {};

    return await Degree.findAll({
      attributes: [
        "title",
        [Sequelize.fn("COUNT", Sequelize.col("Degree.id")), "count"],
      ],
      where: subWhere,
      group: ["title"],
      order: [[Sequelize.literal("count"), "DESC"]],
      limit: 15,
      raw: true,
    });
  }

  async getCertificationTrends(filters = {}) {
    const filteredIds = await this._getFilteredUserIds(filters);
    const where = { completion_date: { [Op.not]: null } };
    if (filteredIds !== null) where.user_id = { [Op.in]: filteredIds };

    return await Certification.findAll({
      attributes: [
        [Sequelize.fn("YEAR", Sequelize.col("completion_date")), "year"],
        [Sequelize.fn("COUNT", Sequelize.col("Certification.id")), "count"],
      ],
      where,
      group: [Sequelize.fn("YEAR", Sequelize.col("completion_date"))],
      order: [[Sequelize.literal("year"), "ASC"]],
      raw: true,
    });
  }

  async getCourseTrends(filters = {}) {
    const filteredIds = await this._getFilteredUserIds(filters);
    const where = { completion_date: { [Op.not]: null } };
    if (filteredIds !== null) where.user_id = { [Op.in]: filteredIds };

    return await ProfessionalCourse.findAll({
      attributes: [
        [Sequelize.fn("YEAR", Sequelize.col("completion_date")), "year"],
        [
          Sequelize.fn("COUNT", Sequelize.col("ProfessionalCourse.id")),
          "count",
        ],
      ],
      where,
      group: [Sequelize.fn("YEAR", Sequelize.col("completion_date"))],
      order: [[Sequelize.literal("year"), "ASC"]],
      raw: true,
    });
  }

  async getAlumniDirectory(filters = {}, page = 1, limit = 20) {
    const offset = (page - 1) * limit;
    const degreeWhere = this._buildDegreeFilter(filters);
    const employmentWhere = this._buildEmploymentFilter(filters);

    const includeArray = [
      {
        model: Profile,
        as: "profile",
        attributes: [
          "biography",
          "linkedin_url",
          "profile_image",
          "current_job_title",
          "current_company",
        ],
      },
      {
        model: Degree,
        as: "degrees",
        attributes: ["title", "institution", "completion_date"],
        ...(Object.keys(degreeWhere).length > 0
          ? { where: degreeWhere, required: true }
          : {}),
      },
      {
        model: Employment,
        as: "employments",
        attributes: [
          "job_title",
          "company",
          "start_date",
          "end_date",
          "is_current",
        ],
        ...(Object.keys(employmentWhere).length > 0
          ? { where: employmentWhere, required: true }
          : {}),
      },
    ];

    const { rows, count } = await User.findAndCountAll({
      where: { role: "alumni", is_email_verified: true },
      attributes: ["id", "email", "first_name", "last_name", "created_at"],
      include: includeArray,
      distinct: true,
      limit,
      offset,
      order: [["last_name", "ASC"]],
    });

    return {
      alumni: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
    };
  }

  async getExportData(filters = {}) {
    return await User.findAll({
      where: { role: "alumni", is_email_verified: true },
      attributes: ["id", "email", "first_name", "last_name"],
      include: [
        { model: Profile, as: "profile" },
        { model: Degree, as: "degrees" },
        { model: Certification, as: "certifications" },
        { model: Licence, as: "licences" },
        { model: ProfessionalCourse, as: "professionalCourses" },
        { model: Employment, as: "employments" },
      ],
      order: [["last_name", "ASC"]],
    });
  }
}

export default new AnalyticsRepository();
