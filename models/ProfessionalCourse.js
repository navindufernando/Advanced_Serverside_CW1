import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ProfessionalCourse = sequelize.define('ProfessionalCourse', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  provider: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  url: {
    type: DataTypes.STRING(500),
    allowNull: true,
    validate: { isUrl: true }
  },
  completion_date: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'professional_courses',
  indexes: [{ fields: ['user_id'] }]
});

export default ProfessionalCourse;
