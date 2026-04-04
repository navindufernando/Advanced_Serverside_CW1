import { User, Profile } from '../models/index.js';
import { Op } from 'sequelize';

class UserRepository {

  async create(userData) {
    return await User.create(userData);
  }

  async findById(id) {
    return await User.findByPk(id, {
      attributes: { exclude: ['password'] }
    });
  }

  async findByIdWithPassword(id) {
    return await User.findByPk(id);
  }

  async findByEmail(email) {
    return await User.findOne({ where: { email } });
  }

  async findByVerificationToken(token) {
    return await User.findOne({
      where: {
        email_verification_token: token,
        email_verification_token_expires: { [Op.gt]: new Date() }
      }
    });
  }

  async findByResetToken(token) {
    return await User.findOne({
      where: {
        password_reset_token: token,
        password_reset_token_expires: { [Op.gt]: new Date() }
      }
    });
  }

  async update(id, updateData) {
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.update(updateData);
  }

  async findByIdWithProfile(id) {
    return await User.findByPk(id, {
      attributes: { exclude: ['password'] },
      include: [{ model: Profile, as: 'profile' }]
    });
  }

  async emailExists(email) {
    const count = await User.count({ where: { email } });
    return count > 0;
  }

  async findAll(options = {}) {
    const { page = 1, limit = 20 } = options;
    return await User.findAndCountAll({
      attributes: { exclude: ['password'] },
      limit,
      offset: (page - 1) * limit,
      order: [['created_at', 'DESC']]
    });
  }
}

export default new UserRepository();
