import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Profile = sequelize.define('Profile', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  biography: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  linkedin_url: {
    type: DataTypes.STRING(500),
    allowNull: true,
    validate: {
      isUrl: true
    }
  },
  profile_image: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  current_job_title: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  current_company: {
    type: DataTypes.STRING(200),
    allowNull: true
  },
  is_profile_complete: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  appearance_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  monthly_appearance_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  last_appearance_reset: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  is_alumni_of_the_day: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  alumni_of_day_date: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  attended_university_event: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'profiles',
  indexes: [
    { unique: true, fields: ['user_id'] },
    { fields: ['is_alumni_of_the_day'] }
  ]
});

export default Profile;
