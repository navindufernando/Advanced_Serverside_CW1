import dotenv from 'dotenv';
dotenv.config();

import { sequelize } from '../models/index.js';

async function migrate() {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('Database connection established.');

    console.log('Syncing models to database...');
    await sequelize.sync({
      alter: process.env.NODE_ENV === 'development'
    });

    console.log('All models synchronised successfully.');
    console.log('\nTables created:');
    console.log('  - users');
    console.log('  - profiles');
    console.log('  - degrees');
    console.log('  - certifications');
    console.log('  - licences');
    console.log('  - professional_courses');
    console.log('  - employments');
    console.log('  - bids');
    console.log('  - api_keys');
    console.log('  - api_logs');

    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error.message);
    process.exit(1);
  }
}

migrate();
