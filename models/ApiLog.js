import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ApiLog = sequelize.define('ApiLog', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  api_key_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'api_keys',
      key: 'id'
    }
  },
  endpoint: {
    type: DataTypes.STRING(500),
    allowNull: false
  },
  method: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  ip_address: {
    type: DataTypes.STRING(45),
    allowNull: true
  },
  user_agent: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  response_status: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  response_time_ms: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'api_logs',
  indexes: [
    { fields: ['api_key_id'] },
    { fields: ['created_at'] },
    { fields: ['endpoint'] }
  ]
});

export default ApiLog;
