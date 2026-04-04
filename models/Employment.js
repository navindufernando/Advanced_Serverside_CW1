import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Employment = sequelize.define('Employment', {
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
  job_title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  company: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  start_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  end_date: {
    type: DataTypes.DATEONLY,
    allowNull: true // null means current position
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  is_current: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'employments',
  indexes: [{ fields: ['user_id'] }]
});

export default Employment;
