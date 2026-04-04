-- Create Database if it not in there 
CREATE DATABASE IF NOT EXISTS alumni_influencers
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE alumni_influencers;

-- 1. USERS TABLE - Authentication credentials and basic info

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  is_email_verified BOOLEAN DEFAULT FALSE,
  email_verification_token VARCHAR(255) NULL,
  email_verification_token_expires DATETIME NULL,
  password_reset_token VARCHAR(255) NULL,
  password_reset_token_expires DATETIME NULL,
  role ENUM('alumni', 'admin', 'developer') DEFAULT 'alumni',
  is_active BOOLEAN DEFAULT TRUE,
  last_login DATETIME NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_email (email),
  INDEX idx_verification_token (email_verification_token),
  INDEX idx_reset_token (password_reset_token)
) ENGINE=InnoDB;

-- 2. PROFILES TABLE - Alumni personal information and public profile details (1:1 with Users)

CREATE TABLE IF NOT EXISTS profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  biography TEXT NULL,
  linkedin_url VARCHAR(500) NULL,
  profile_image VARCHAR(500) NULL,
  phone VARCHAR(20) NULL,
  current_job_title VARCHAR(200) NULL,
  current_company VARCHAR(200) NULL,
  is_profile_complete BOOLEAN DEFAULT FALSE,
  appearance_count INT DEFAULT 0,
  monthly_appearance_count INT DEFAULT 0,
  last_appearance_reset DATE NULL,
  is_alumni_of_the_day BOOLEAN DEFAULT FALSE,
  alumni_of_day_date DATE NULL,
  attended_university_event BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_alumni_of_day (is_alumni_of_the_day)
) ENGINE=InnoDB;

-- 3. DEGREES TABLE - Alumni degrees

CREATE TABLE IF NOT EXISTS degrees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  institution VARCHAR(255) NOT NULL,
  url VARCHAR(500) NULL,
  completion_date DATE NULL,
  description TEXT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- 4. CERTIFICATIONS TABLE 
CREATE TABLE IF NOT EXISTS certifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  issuing_organisation VARCHAR(255) NOT NULL,
  url VARCHAR(500) NULL,
  completion_date DATE NULL,
  description TEXT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- 5. LICENCES TABLE

CREATE TABLE IF NOT EXISTS licences (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  awarding_body VARCHAR(255) NOT NULL,
  url VARCHAR(500) NULL,
  completion_date DATE NULL,
  expiry_date DATE NULL,
  description TEXT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- 6. PROFESSIONAL COURSES TABLE 

CREATE TABLE IF NOT EXISTS professional_courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  provider VARCHAR(255) NOT NULL,
  url VARCHAR(500) NULL,
  completion_date DATE NULL,
  description TEXT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- 7. EMPLOYMENTS TABLE 

CREATE TABLE IF NOT EXISTS employments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  job_title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NULL,
  description TEXT NULL,
  is_current BOOLEAN DEFAULT FALSE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- 8. BIDS TABLE - Blind bidding system 

CREATE TABLE IF NOT EXISTS bids (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  bidding_date DATE NOT NULL COMMENT 'The display date this bid competes for',
  status ENUM('active', 'won', 'lost', 'cancelled') DEFAULT 'active',
  is_winner BOOLEAN DEFAULT FALSE,
  cancelled_at DATETIME NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_bidding_date (bidding_date),
  INDEX idx_date_status (bidding_date, status),
  UNIQUE KEY idx_user_date (user_id, bidding_date)
) ENGINE=InnoDB;

-- 9. API KEYS TABLE - Developer access management 

CREATE TABLE IF NOT EXISTS api_keys (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  `key` VARCHAR(255) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  last_used_at DATETIME NULL,
  usage_count INT DEFAULT 0,
  revoked_at DATETIME NULL,
  expires_at DATETIME NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE INDEX idx_key (`key`),
  INDEX idx_user_id (user_id),
  INDEX idx_is_active (is_active)
) ENGINE=InnoDB;

-- 10. API LOGS TABLE - Usage tracking 

CREATE TABLE IF NOT EXISTS api_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  api_key_id INT NOT NULL,
  endpoint VARCHAR(500) NOT NULL,
  method VARCHAR(10) NOT NULL,
  ip_address VARCHAR(45) NULL,
  user_agent VARCHAR(500) NULL,
  response_status INT NULL,
  response_time_ms INT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  FOREIGN KEY (api_key_id) REFERENCES api_keys(id) ON DELETE CASCADE,
  INDEX idx_api_key_id (api_key_id),
  INDEX idx_created_at (created_at),
  INDEX idx_endpoint (endpoint)
) ENGINE=InnoDB;
