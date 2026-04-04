import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Bid = sequelize.define('Bid', {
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
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0.01
    }
  },
  bidding_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    comment: 'The date this bid is competing for (the display day)'
  },
  status: {
    type: DataTypes.ENUM('active', 'won', 'lost', 'cancelled'),
    defaultValue: 'active'
  },
  is_winner: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  cancelled_at: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'bids',
  indexes: [
    { fields: ['user_id'] },
    { fields: ['bidding_date'] },
    { fields: ['bidding_date', 'status'] },
    { fields: ['user_id', 'bidding_date'], unique: true }
  ]
});

export default Bid;
