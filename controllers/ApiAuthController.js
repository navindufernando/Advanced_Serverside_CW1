import authService from '../services/AuthService.js';
import { generateToken, setTokenCookie, clearTokenCookie } from '../middlewares/auth.js';

class ApiAuthController {
  /** POST /api/v1/auth/register */
  async register(req, res) {
    try {
      const { email, password, first_name, last_name } = req.body;
      const user = await authService.register({ email, password, first_name, last_name });
      return res.status(201).json({
        success: true,
        message: 'Registration successful. Check your terminal/email for the verification link.',
        data: { userId: user.id, email: user.email }
      });
    } catch (error) {
      const status = error.message.includes('already exists') ? 409 : 400;
      return res.status(status).json({ success: false, message: error.message });
    }
  }

  /** POST /api/v1/auth/login */
  async login(req, res) {
    try {
      const user = await authService.login(req.body.email, req.body.password);
      const token = generateToken(user);
      setTokenCookie(res, token);
      return res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          token,
          user: { id: user.id, email: user.email, firstName: user.first_name, lastName: user.last_name, role: user.role }
        }
      });
    } catch (error) {
      return res.status(401).json({ success: false, message: error.message });
    }
  }

  /** GET /api/v1/auth/verify-email/:token */
  async verifyEmail(req, res) {
    try {
      if (!req.params.token || !/^[a-f0-9]{64}$/.test(req.params.token)) {
        return res.status(400).json({ success: false, message: 'Invalid token format' });
      }
      await authService.verifyEmail(req.params.token);
      return res.status(200).json({ success: true, message: 'Email verified successfully. You can now login.' });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  /** POST /api/v1/auth/forgot-password */
  async forgotPassword(req, res) {
    try {
      await authService.requestPasswordReset(req.body.email);
      return res.status(200).json({ success: true, message: 'If an account exists, a reset link has been sent.' });
    } catch (error) {
      return res.status(200).json({ success: true, message: 'If an account exists, a reset link has been sent.' });
    }
  }

  /** POST /api/v1/auth/reset-password/:token */
  async resetPassword(req, res) {
    try {
      await authService.resetPassword(req.params.token, req.body.password);
      return res.status(200).json({ success: true, message: 'Password reset successful. You can now login.' });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  /** POST /api/v1/auth/logout */
  async logout(req, res) {
    clearTokenCookie(res);
    return res.status(200).json({ success: true, message: 'Logged out successfully' });
  }

  /** POST /api/v1/auth/resend-verification */
  async resendVerification(req, res) {
    try {
      await authService.resendVerificationEmail(req.body.email);
      return res.status(200).json({ success: true, message: 'Verification email resent. Check terminal/inbox.' });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }
}

export default new ApiAuthController();
