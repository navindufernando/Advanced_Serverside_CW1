import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import config from '../config/app.js';
import userRepository from '../repositories/UserRepository.js';
import profileRepository from '../repositories/ProfileRepository.js';
import emailService from './EmailService.js';

class AuthService {
  async register({ email, password, first_name, last_name }) {
    const domain = email.split('@')[1];
    if (domain !== config.universityDomain) {
      throw new Error(`Registration requires a @${config.universityDomain} email address`);
    }
    const exists = await userRepository.emailExists(email);
    if (exists) throw new Error('An account with this email already exists');
    this._validatePasswordStrength(password);
    const hashedPassword = await bcrypt.hash(password, config.bcryptSaltRounds);
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const tokenExpiry = new Date(Date.now() + config.emailVerificationTokenExpiry * 60 * 1000);
    const user = await userRepository.create({
      email: email.toLowerCase().trim(), password: hashedPassword,
      first_name: first_name.trim(), last_name: last_name.trim(),
      email_verification_token: verificationToken, email_verification_token_expires: tokenExpiry
    });
    await profileRepository.createProfile({ user_id: user.id });
    await emailService.sendVerificationEmail(user, verificationToken);
    return user;
  }

  async login(email, password) {
    const user = await userRepository.findByEmail(email.toLowerCase().trim());
    if (!user) throw new Error('Invalid email or password');
    if (!user.is_active) throw new Error('Your account has been deactivated.');
    if (!user.is_email_verified) throw new Error('Please verify your email address before logging in.');
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Invalid email or password');
    await userRepository.update(user.id, { last_login: new Date() });
    return user;
  }

  async verifyEmail(token) {
    const user = await userRepository.findByVerificationToken(token);
    if (!user) throw new Error('Invalid or expired verification token.');
    await userRepository.update(user.id, { is_email_verified: true, email_verification_token: null, email_verification_token_expires: null });
    return user;
  }

  async requestPasswordReset(email) {
    const user = await userRepository.findByEmail(email.toLowerCase().trim());
    if (!user) return;
    const resetToken = crypto.randomBytes(32).toString('hex');
    const tokenExpiry = new Date(Date.now() + config.passwordResetTokenExpiry * 60 * 1000);
    await userRepository.update(user.id, { password_reset_token: resetToken, password_reset_token_expires: tokenExpiry });
    await emailService.sendPasswordResetEmail(user, resetToken);
  }

  async resetPassword(token, newPassword) {
    const user = await userRepository.findByResetToken(token);
    if (!user) throw new Error('Invalid or expired reset token.');
    this._validatePasswordStrength(newPassword);
    const hashedPassword = await bcrypt.hash(newPassword, config.bcryptSaltRounds);
    await userRepository.update(user.id, { password: hashedPassword, password_reset_token: null, password_reset_token_expires: null });
    return user;
  }

  async resendVerificationEmail(email) {
    const user = await userRepository.findByEmail(email.toLowerCase().trim());
    if (!user) throw new Error('No account found with this email address');
    if (user.is_email_verified) throw new Error('Email is already verified');
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const tokenExpiry = new Date(Date.now() + config.emailVerificationTokenExpiry * 60 * 1000);
    await userRepository.update(user.id, { email_verification_token: verificationToken, email_verification_token_expires: tokenExpiry });
    await emailService.sendVerificationEmail(user, verificationToken);
  }

  _validatePasswordStrength(password) {
    const errors = [];
    if (password.length < 8) errors.push('at least 8 characters');
    if (!/[A-Z]/.test(password)) errors.push('at least one uppercase letter');
    if (!/[a-z]/.test(password)) errors.push('at least one lowercase letter');
    if (!/[0-9]/.test(password)) errors.push('at least one digit');
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) errors.push('at least one special character');
    if (errors.length > 0) throw new Error(`Password must contain: ${errors.join(', ')}`);
  }
}

export default new AuthService();
