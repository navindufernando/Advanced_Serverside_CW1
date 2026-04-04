import sequelize from '../config/database.js';
import User from './User.js';
import Profile from './Profile.js';
import Degree from './Degree.js';
import Certification from './Certification.js';
import Licence from './Licence.js';
import ProfessionalCourse from './ProfessionalCourse.js';
import Employment from './Employment.js';
import Bid from './Bid.js';
import ApiKey from './ApiKey.js';
import ApiLog from './ApiLog.js';

// User <-> Profile
User.hasOne(Profile, { foreignKey: 'user_id', as: 'profile', onDelete: 'CASCADE' });
Profile.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User <-> Degrees 
User.hasMany(Degree, { foreignKey: 'user_id', as: 'degrees', onDelete: 'CASCADE' });
Degree.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User <-> Certifications
User.hasMany(Certification, { foreignKey: 'user_id', as: 'certifications', onDelete: 'CASCADE' });
Certification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User <-> Licences 
User.hasMany(Licence, { foreignKey: 'user_id', as: 'licences', onDelete: 'CASCADE' });
Licence.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User <-> ProfessionalCourses 
User.hasMany(ProfessionalCourse, { foreignKey: 'user_id', as: 'professionalCourses', onDelete: 'CASCADE' });
ProfessionalCourse.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User <-> Employments
User.hasMany(Employment, { foreignKey: 'user_id', as: 'employments', onDelete: 'CASCADE' });
Employment.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User <-> Bids 
User.hasMany(Bid, { foreignKey: 'user_id', as: 'bids', onDelete: 'CASCADE' });
Bid.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User <-> ApiKeys
User.hasMany(ApiKey, { foreignKey: 'user_id', as: 'apiKeys', onDelete: 'CASCADE' });
ApiKey.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// ApiKey <-> ApiLogs 
ApiKey.hasMany(ApiLog, { foreignKey: 'api_key_id', as: 'logs', onDelete: 'CASCADE' });
ApiLog.belongsTo(ApiKey, { foreignKey: 'api_key_id', as: 'apiKey' });

export { sequelize, User, Profile, Degree, Certification, Licence, ProfessionalCourse, Employment, Bid, ApiKey, ApiLog };
