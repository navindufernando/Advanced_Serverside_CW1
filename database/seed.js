import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import crypto from "crypto";
import {
  sequelize,
  User,
  Profile,
  Degree,
  Certification,
  Licence,
  ProfessionalCourse,
  Employment,
  Bid,
  ApiKey,
} from "../models/index.js";

async function seed() {
  try {
    console.log("Connecting to database...");
    await sequelize.authenticate();

    await sequelize.sync({ force: true });
    console.log("Tables recreated.");

    const hashedPassword = await bcrypt.hash("Test@1234", 12);

    const users = await User.bulkCreate([
      {
        email: "john.doe@westminster.ac.uk",
        password: hashedPassword,
        first_name: "John",
        last_name: "Doe",
        is_email_verified: true,
        role: "alumni",
      },
      {
        email: "jane.smith@westminster.ac.uk",
        password: hashedPassword,
        first_name: "Jane",
        last_name: "Smith",
        is_email_verified: true,
        role: "alumni",
      },
      {
        email: "alice.kumar@westminster.ac.uk",
        password: hashedPassword,
        first_name: "Alice",
        last_name: "Kumar",
        is_email_verified: true,
        role: "alumni",
      },
      {
        email: "bob.patel@westminster.ac.uk",
        password: hashedPassword,
        first_name: "Bob",
        last_name: "Patel",
        is_email_verified: true,
        role: "alumni",
      },
      {
        email: "charlie.wang@westminster.ac.uk",
        password: hashedPassword,
        first_name: "Charlie",
        last_name: "Wang",
        is_email_verified: true,
        role: "alumni",
      },
      {
        email: "diana.silva@westminster.ac.uk",
        password: hashedPassword,
        first_name: "Diana",
        last_name: "Silva",
        is_email_verified: true,
        role: "alumni",
      },
      {
        email: "admin@westminster.ac.uk",
        password: hashedPassword,
        first_name: "Admin",
        last_name: "User",
        is_email_verified: true,
        role: "admin",
      },
      {
        email: "dev@westminster.ac.uk",
        password: hashedPassword,
        first_name: "Developer",
        last_name: "Account",
        is_email_verified: true,
        role: "developer",
      },
    ]);
    console.log(`Created ${users.length} users.`);

    await Profile.bulkCreate([
      {
        user_id: users[0].id,
        biography:
          "Senior Software Engineer with 10 years of experience in cloud and distributed systems.",
        linkedin_url: "https://linkedin.com/in/johndoe",
        profile_image: "/uploads/profiles/default.png",
        current_job_title: "Senior Software Engineer",
        current_company: "Google",
        phone: "+94 7700 900001",
        is_profile_complete: true,
      },
      {
        user_id: users[1].id,
        biography:
          "Data Scientist specialising in machine learning and AI applications.",
        linkedin_url: "https://linkedin.com/in/janesmith",
        profile_image: "/uploads/profiles/default.png",
        current_job_title: "Lead Data Scientist",
        current_company: "DeepMind",
        phone: "+94 7700 900002",
        is_profile_complete: true,
      },
      {
        user_id: users[2].id,
        biography:
          "Full-stack developer with a passion for fintech and blockchain.",
        linkedin_url: "https://linkedin.com/in/alicekumar",
        profile_image: "/uploads/profiles/default.png",
        current_job_title: "Full Stack Developer",
        current_company: "Revolut",
        phone: "+94 7700 900003",
        is_profile_complete: true,
      },
      {
        user_id: users[3].id,
        biography:
          "DevOps engineer focused on Kubernetes and CI/CD automation.",
        linkedin_url: "https://linkedin.com/in/bobpatel",
        current_job_title: "DevOps Engineer",
        current_company: "Amazon",
        is_profile_complete: true,
      },
      {
        user_id: users[4].id,
        biography: "Product Manager transitioning from software development.",
        linkedin_url: "https://linkedin.com/in/charliewang",
        current_job_title: "Product Manager",
        current_company: "Meta",
        is_profile_complete: true,
      },
      {
        user_id: users[5].id,
        biography: "Cybersecurity analyst protecting enterprise systems.",
        linkedin_url: "https://linkedin.com/in/dianasilva",
        current_job_title: "Security Analyst",
        current_company: "BAE Systems",
        is_profile_complete: true,
      },
      { user_id: users[6].id },
      { user_id: users[7].id },
    ]);

    await Degree.bulkCreate([
      {
        user_id: users[0].id,
        title: "BSc Computer Science",
        institution: "University of Eastminster",
        url: "https://westminster.ac.uk/courses/cs",
        completion_date: "2015-06-15",
      },
      {
        user_id: users[0].id,
        title: "MSc Artificial Intelligence",
        institution: "University of Eastminster",
        completion_date: "2017-06-15",
      },
      {
        user_id: users[1].id,
        title: "BSc Mathematics",
        institution: "University of Eastminster",
        completion_date: "2016-06-15",
      },
      {
        user_id: users[1].id,
        title: "MSc Data Science",
        institution: "University of Eastminster",
        completion_date: "2018-06-15",
      },
      {
        user_id: users[2].id,
        title: "BSc Computer Science",
        institution: "University of Eastminster",
        completion_date: "2018-06-15",
      },
      {
        user_id: users[3].id,
        title: "BSc Computer Science",
        institution: "University of Eastminster",
        completion_date: "2017-06-15",
      },
      {
        user_id: users[3].id,
        title: "MSc Cloud Computing",
        institution: "University of Eastminster",
        completion_date: "2019-06-15",
      },
      {
        user_id: users[4].id,
        title: "BSc Business Management",
        institution: "University of Eastminster",
        completion_date: "2016-06-15",
      },
      {
        user_id: users[5].id,
        title: "BSc Computer Science",
        institution: "University of Eastminster",
        completion_date: "2019-06-15",
      },
      {
        user_id: users[5].id,
        title: "MSc Cybersecurity",
        institution: "University of Eastminster",
        completion_date: "2021-06-15",
      },
    ]);

    await Certification.bulkCreate([
      {
        user_id: users[0].id,
        title: "AWS Solutions Architect",
        issuing_organisation: "Amazon Web Services",
        completion_date: "2022-03-10",
      },
      {
        user_id: users[0].id,
        title: "Google Cloud Professional",
        issuing_organisation: "Google Cloud",
        completion_date: "2023-01-15",
      },
      {
        user_id: users[0].id,
        title: "Certified Kubernetes Administrator",
        issuing_organisation: "CNCF",
        completion_date: "2023-06-20",
      },
      {
        user_id: users[1].id,
        title: "TensorFlow Developer Certificate",
        issuing_organisation: "Google",
        completion_date: "2023-01-20",
      },
      {
        user_id: users[1].id,
        title: "AWS Machine Learning Specialty",
        issuing_organisation: "Amazon Web Services",
        completion_date: "2023-08-10",
      },
      {
        user_id: users[2].id,
        title: "AWS Solutions Architect",
        issuing_organisation: "Amazon Web Services",
        completion_date: "2022-11-05",
      },
      {
        user_id: users[2].id,
        title: "Azure Developer Associate",
        issuing_organisation: "Microsoft",
        completion_date: "2023-04-12",
      },
      {
        user_id: users[3].id,
        title: "Certified Kubernetes Administrator",
        issuing_organisation: "CNCF",
        completion_date: "2021-09-15",
      },
      {
        user_id: users[3].id,
        title: "AWS Solutions Architect",
        issuing_organisation: "Amazon Web Services",
        completion_date: "2022-02-28",
      },
      {
        user_id: users[3].id,
        title: "HashiCorp Terraform Associate",
        issuing_organisation: "HashiCorp",
        completion_date: "2023-03-01",
      },
      {
        user_id: users[4].id,
        title: "Certified Scrum Master",
        issuing_organisation: "Scrum Alliance",
        completion_date: "2021-05-10",
      },
      {
        user_id: users[4].id,
        title: "Google Analytics Certification",
        issuing_organisation: "Google",
        completion_date: "2022-07-20",
      },
      {
        user_id: users[5].id,
        title: "CompTIA Security+",
        issuing_organisation: "CompTIA",
        completion_date: "2022-01-15",
      },
      {
        user_id: users[5].id,
        title: "Certified Ethical Hacker",
        issuing_organisation: "EC-Council",
        completion_date: "2023-02-28",
      },
      {
        user_id: users[5].id,
        title: "AWS Solutions Architect",
        issuing_organisation: "Amazon Web Services",
        completion_date: "2023-09-01",
      },
    ]);

    await Licence.bulkCreate([
      {
        user_id: users[0].id,
        title: "Chartered IT Professional (CITP)",
        awarding_body: "BCS",
        completion_date: "2021-05-01",
      },
      {
        user_id: users[5].id,
        title: "CISSP",
        awarding_body: "ISC²",
        completion_date: "2023-06-01",
      },
    ]);

    await ProfessionalCourse.bulkCreate([
      {
        user_id: users[0].id,
        title: "Docker & Kubernetes Masterclass",
        provider: "Udemy",
        completion_date: "2021-03-15",
      },
      {
        user_id: users[1].id,
        title: "Machine Learning Specialisation",
        provider: "Coursera / Stanford",
        completion_date: "2022-08-15",
      },
      {
        user_id: users[1].id,
        title: "Deep Learning Specialisation",
        provider: "Coursera / DeepLearning.AI",
        completion_date: "2023-03-20",
      },
      {
        user_id: users[2].id,
        title: "React & Node.js Bootcamp",
        provider: "Udemy",
        completion_date: "2021-06-10",
      },
      {
        user_id: users[2].id,
        title: "Blockchain Fundamentals",
        provider: "edX / Berkeley",
        completion_date: "2022-09-01",
      },
      {
        user_id: users[3].id,
        title: "Docker & Kubernetes Masterclass",
        provider: "Udemy",
        completion_date: "2020-11-20",
      },
      {
        user_id: users[3].id,
        title: "Terraform for DevOps",
        provider: "A Cloud Guru",
        completion_date: "2022-04-15",
      },
      {
        user_id: users[4].id,
        title: "Agile Product Management",
        provider: "Coursera",
        completion_date: "2021-07-20",
      },
      {
        user_id: users[4].id,
        title: "SQL for Data Analytics",
        provider: "DataCamp",
        completion_date: "2022-01-10",
      },
      {
        user_id: users[5].id,
        title: "Ethical Hacking Bootcamp",
        provider: "Udemy",
        completion_date: "2021-10-05",
      },
    ]);

    await Employment.bulkCreate([
      {
        user_id: users[0].id,
        job_title: "Senior Software Engineer",
        company: "Google",
        start_date: "2020-01-15",
        is_current: true,
      },
      {
        user_id: users[0].id,
        job_title: "Software Engineer",
        company: "Facebook",
        start_date: "2017-07-01",
        end_date: "2019-12-31",
      },
      {
        user_id: users[1].id,
        job_title: "Lead Data Scientist",
        company: "DeepMind",
        start_date: "2021-03-01",
        is_current: true,
      },
      {
        user_id: users[1].id,
        job_title: "Data Analyst",
        company: "Barclays",
        start_date: "2018-08-01",
        end_date: "2021-02-28",
      },
      {
        user_id: users[2].id,
        job_title: "Full Stack Developer",
        company: "Revolut",
        start_date: "2021-06-01",
        is_current: true,
      },
      {
        user_id: users[2].id,
        job_title: "Junior Developer",
        company: "Accenture",
        start_date: "2019-01-15",
        end_date: "2021-05-31",
      },
      {
        user_id: users[3].id,
        job_title: "DevOps Engineer",
        company: "Amazon",
        start_date: "2022-01-10",
        is_current: true,
      },
      {
        user_id: users[3].id,
        job_title: "Systems Administrator",
        company: "NHS Digital",
        start_date: "2019-07-01",
        end_date: "2021-12-31",
      },
      {
        user_id: users[4].id,
        job_title: "Product Manager",
        company: "Meta",
        start_date: "2022-04-01",
        is_current: true,
      },
      {
        user_id: users[4].id,
        job_title: "Business Analyst",
        company: "Deloitte",
        start_date: "2017-09-01",
        end_date: "2022-03-31",
      },
      {
        user_id: users[5].id,
        job_title: "Security Analyst",
        company: "BAE Systems",
        start_date: "2022-09-01",
        is_current: true,
      },
      {
        user_id: users[5].id,
        job_title: "Junior Security Consultant",
        company: "PwC",
        start_date: "2021-07-01",
        end_date: "2022-08-31",
      },
    ]);

    const arKey = crypto.randomBytes(32).toString("hex");
    const analyticsKey = crypto.randomBytes(32).toString("hex");
    const fullKey = crypto.randomBytes(32).toString("hex");

    await ApiKey.bulkCreate([
      {
        user_id: users[7].id,
        key: `alumni_api_${arKey}`,
        name: "AR Client Key",
        client_type: "ar_app",
        permissions: ["read:alumni_of_day"],
        is_active: true,
      },
      {
        user_id: users[7].id,
        key: `alumni_api_${analyticsKey}`,
        name: "Analytics Dashboard Key",
        client_type: "analytics_dashboard",
        permissions: ["read:alumni", "read:analytics"],
        is_active: true,
      },
      {
        user_id: users[7].id,
        key: `alumni_api_${fullKey}`,
        name: "Full Access Key",
        client_type: "full_access",
        permissions: [
          "read:alumni",
          "read:analytics",
          "read:alumni_of_day",
          "write:alumni",
        ],
        is_active: true,
      },
    ]);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    await Bid.create({
      user_id: users[0].id,
      amount: 250.0,
      bidding_date: tomorrow.toISOString().split("T")[0],
      status: "active",
    });

    console.log("\nSeed data created successfully!");
    console.log("\nTest accounts:");
    console.log("  Alumni 1:  john.doe@westminster.ac.uk / Test@1234");
    console.log("  Alumni 2:  jane.smith@westminster.ac.uk / Test@1234");
    console.log("  Alumni 3:  alice.kumar@westminster.ac.uk / Test@1234");
    console.log("  Alumni 4:  bob.patel@westminster.ac.uk / Test@1234");
    console.log("  Alumni 5:  charlie.wang@westminster.ac.uk / Test@1234");
    console.log("  Alumni 6:  diana.silva@westminster.ac.uk / Test@1234");
    console.log("  Admin:     admin@westminster.ac.uk / Test@1234");
    console.log("  Developer: dev@westminster.ac.uk / Test@1234");
    console.log(`\nAPI Keys (scoped):`);
    console.log(`  AR App Key:        alumni_api_${arKey}`);
    console.log(`    Permissions:     read:alumni_of_day`);
    console.log(`  Analytics Key:     alumni_api_${analyticsKey}`);
    console.log(`    Permissions:     read:alumni, read:analytics`);
    console.log(`  Full Access Key:   alumni_api_${fullKey}`);
    console.log(
      `    Permissions:     read:alumni, read:analytics, read:alumni_of_day, write:alumni`
    );

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    console.error(error);
    process.exit(1);
  }
}

seed();
