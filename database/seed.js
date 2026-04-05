import dotenv from 'dotenv';
dotenv.config();

import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import {
  sequelize, User, Profile, Degree, Certification,
  Licence, ProfessionalCourse, Employment, Bid, ApiKey
} from '../models/index.js';

async function seed() {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();

    await sequelize.sync({ force: true });
    console.log('Tables recreated.');

    const hashedPassword = await bcrypt.hash('Test@1234', 12);

    const users = await User.bulkCreate([
      {
        email: 'john.doe@westminster.ac.uk',
        password: hashedPassword,
        first_name: 'John',
        last_name: 'Doe',
        is_email_verified: true,
        role: 'alumni'
      },
      {
        email: 'jane.smith@westminster.ac.uk',
        password: hashedPassword,
        first_name: 'Jane',
        last_name: 'Smith',
        is_email_verified: true,
        role: 'alumni'
      },
      {
        email: 'admin@westminster.ac.uk',
        password: hashedPassword,
        first_name: 'Admin',
        last_name: 'User',
        is_email_verified: true,
        role: 'admin'
      },
      {
        email: 'dev@westminster.ac.uk',
        password: hashedPassword,
        first_name: 'Developer',
        last_name: 'Account',
        is_email_verified: true,
        role: 'developer'
      }
    ]);
    console.log(`Created ${users.length} users.`);

    await Profile.bulkCreate([
      {
        user_id: users[0].id,
        biography: 'Senior Software Engineer with 10 years of experience.',
        linkedin_url: 'https://linkedin.com/in/johndoe',
        profile_image: '/uploads/profiles/default.png',
        current_job_title: 'Senior Software Engineer',
        current_company: 'Google',
        phone: '+94 7700 900001',
        is_profile_complete: true
      },
      {
        user_id: users[1].id,
        biography: 'Data Scientist specialising in machine learning and AI.',
        linkedin_url: 'https://linkedin.com/in/janesmith',
        profile_image: '/uploads/profiles/default.png',
        current_job_title: 'Lead Data Scientist',
        current_company: 'DeepMind',
        phone: '+94 7700 900002',
        is_profile_complete: true
      },
      { user_id: users[2].id },
      { user_id: users[3].id }
    ]);

    await Degree.bulkCreate([
      {
        user_id: users[0].id,
        title: 'BSc Computer Science',
        institution: 'University of Eastminster',
        url: 'https://eastminster.ac.uk/courses/cs',
        completion_date: '2015-06-15'
      },
      {
        user_id: users[0].id,
        title: 'MSc Artificial Intelligence',
        institution: 'University of Eastminster',
        url: 'https://eastminster.ac.uk/courses/ai',
        completion_date: '2017-06-15'
      },
      {
        user_id: users[1].id,
        title: 'BSc Mathematics',
        institution: 'University of Eastminster',
        url: 'https://eastminster.ac.uk/courses/math',
        completion_date: '2016-06-15'
      }
    ]);

    await Certification.bulkCreate([
      {
        user_id: users[0].id,
        title: 'AWS Solutions Architect',
        issuing_organisation: 'Amazon Web Services',
        url: 'https://aws.amazon.com/certification/',
        completion_date: '2022-03-10'
      },
      {
        user_id: users[1].id,
        title: 'TensorFlow Developer Certificate',
        issuing_organisation: 'Google',
        url: 'https://www.tensorflow.org/certificate',
        completion_date: '2023-01-20'
      }
    ]);

    await Licence.bulkCreate([
      {
        user_id: users[0].id,
        title: 'Chartered IT Professional (CITP)',
        awarding_body: 'BCS - The Chartered Institute for IT',
        url: 'https://www.bcs.org/qualifications/',
        completion_date: '2021-05-01'
      }
    ]);

    await ProfessionalCourse.bulkCreate([
      {
        user_id: users[1].id,
        title: 'Machine Learning Specialisation',
        provider: 'Coursera / Stanford',
        url: 'https://www.coursera.org/specializations/ml',
        completion_date: '2022-08-15'
      }
    ]);

    await Employment.bulkCreate([
      {
        user_id: users[0].id,
        job_title: 'Senior Software Engineer',
        company: 'Google',
        start_date: '2020-01-15',
        is_current: true
      },
      {
        user_id: users[0].id,
        job_title: 'Software Engineer',
        company: 'Facebook',
        start_date: '2017-07-01',
        end_date: '2019-12-31'
      },
      {
        user_id: users[1].id,
        job_title: 'Lead Data Scientist',
        company: 'DeepMind',
        start_date: '2021-03-01',
        is_current: true
      }
    ]);

    const rawKey = crypto.randomBytes(32).toString('hex');
    await ApiKey.create({
      user_id: users[3].id,
      key: `alumni_api_${rawKey}`,
      name: 'Test API Key',
      is_active: true
    });

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    await Bid.create({
      user_id: users[0].id,
      amount: 250.00,
      bidding_date: tomorrow.toISOString().split('T')[0],
      status: 'active'
    });

    console.log('\nSeed data created successfully!');
    console.log('\nTest accounts:');
    console.log('  Alumni 1:  john.doe@westminster.ac.uk / Test@1234');
    console.log('  Alumni 2:  jane.smith@westminster.ac.uk / Test@1234');
    console.log('  Admin:     admin@westminster.ac.uk / Test@1234');
    console.log('  Developer: dev@westminster.ac.uk / Test@1234');
    console.log(`  API Key:   alumni_api_${rawKey}`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

seed();
