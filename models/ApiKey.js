import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ApiKey = sequelize.define('ApiKey', {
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
  key: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    comment: 'Friendly name for the API key'
  },

  
  client_type: {
    type: DataTypes.ENUM('analytics_dashboard', 'ar_app', 'full_access'),
    defaultValue: 'ar_app',
    allowNull: false,
    comment: 'Client application type — controls default permission scope'
  },

  permissions: {
    type: DataTypes.JSON,
    defaultValue: ['read:alumni_of_day'],
    allowNull: false,
    comment: 'Scoped permissions granted to this key'
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  last_used_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  usage_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  revoked_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  expires_at: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'api_keys',
  indexes: [
    { unique: true, fields: ['key'] },
    { fields: ['user_id'] },
    { fields: ['is_active'] }
  ]
});

export default ApiKey;