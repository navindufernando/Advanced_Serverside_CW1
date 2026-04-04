import nodemailer from 'nodemailer';
import config from '../config/app.js';

class EmailService {
  constructor() {
    this.isDevMode = !config.smtp.user || config.smtp.user === 'your_mailtrap_user' || config.smtp.user === 'your_mailtrap_username' || config.smtp.user === '';
    if (this.isDevMode) {
      console.log(' Email Service: DEV MODE — Links will appear in this console\n');
      this.transporter = nodemailer.createTransport({ jsonTransport: true });
    } else {
      this.transporter = nodemailer.createTransport({ host: config.smtp.host, port: config.smtp.port, auth: { user: config.smtp.user, pass: config.smtp.pass } });
      console.log(` Email Service: LIVE MODE — SMTP ${config.smtp.host}:${config.smtp.port}`);
    }
  }

  async _send(mailOptions) {
    try {
      await this.transporter.sendMail(mailOptions);
      if (this.isDevMode) {
        console.log('\n' + '='.repeat(70));
        console.log(` EMAIL (dev) To: ${mailOptions.to} | Subject: ${mailOptions.subject}`);
        const linkRegex = /href="(http[^"]+)"/g; let match;
        while ((match = linkRegex.exec(mailOptions.html)) !== null) console.log(`  🔗 ${match[1]}`);
        console.log('='.repeat(70) + '\n');
      }
    } catch (error) { console.error(` Email error: ${error.message}`); }
  }

  async sendVerificationEmail(user, token) {
    const url = `${config.baseUrl}/api/v1/auth/verify-email/${token}`;
    if (this.isDevMode) { console.log(`\n${'*'.repeat(70)}\n VERIFICATION LINK for ${user.email}\n   ${url}\n${'*'.repeat(70)}\n`); }
    await this._send({ from: `"${config.smtp.fromName}" <${config.smtp.from}>`, to: user.email, subject: 'Verify Your Email - Alumni Influencers', html: `<div style="max-width:600px;margin:0 auto;font-family:Arial"><h2>Welcome!</h2><p>Hello ${user.first_name},</p><p>Verify your email:</p><a href="${url}" style="background:#3498db;color:#fff;padding:12px 30px;text-decoration:none;border-radius:5px">Verify Email</a><p>${url}</p><p>Expires in ${config.emailVerificationTokenExpiry/60} hours.</p></div>` });
  }

  async sendPasswordResetEmail(user, token) {
    const url = `${config.baseUrl}/auth/reset-password/${token}`;
    if (this.isDevMode) { console.log(`\n${'*'.repeat(70)}\n RESET LINK for ${user.email}\n   ${url}\n${'*'.repeat(70)}\n`); }
    await this._send({ from: `"${config.smtp.fromName}" <${config.smtp.from}>`, to: user.email, subject: 'Password Reset - Alumni Influencers', html: `<div style="max-width:600px;margin:0 auto;font-family:Arial"><h2>Password Reset</h2><p>Hello ${user.first_name},</p><a href="${url}" style="background:#e74c3c;color:#fff;padding:12px 30px;text-decoration:none;border-radius:5px">Reset Password</a><p>${url}</p><p>Expires in ${config.passwordResetTokenExpiry} minutes.</p></div>` });
  }

  async sendBidNotification(user, status, amount, biddingDate) {
    const msgs = { won: 'Congratulations! You won!', lost: 'You did not win this time.', outbid: 'You have been outbid.' };
    if (this.isDevMode) { console.log(`\n BID: ${user.email} | ${status.toUpperCase()} | £${amount} | ${biddingDate}\n`); }
    await this._send({ from: `"${config.smtp.fromName}" <${config.smtp.from}>`, to: user.email, subject: `Bid ${status} - Alumni Influencers`, html: `<div style="max-width:600px;margin:0 auto;font-family:Arial"><h2>Bid Update</h2><p>${msgs[status]}</p><p>Amount: £${amount} | Date: ${biddingDate} | Status: ${status.toUpperCase()}</p></div>` });
  }
}

export default new EmailService();
