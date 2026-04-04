import authService from '../services/AuthService.js';
import { generateToken, setTokenCookie, clearTokenCookie } from '../middlewares/auth.js';

class AuthController {
  // REGISTRATION

  /** GET /auth/register — Show registration form */
  getRegister(req, res) {
    return res.status(200).render('auth/register', {
      title: 'Register',
      formData: req.flash('formData')[0] || {}
    });
  }

  /** POST /auth/register — Process registration */
  async postRegister(req, res) {
    try {
      const { email, password, first_name, last_name } = req.body;

      // Sanitise inputs (this is already done by express validator middleware)
      await authService.register({ email, password, first_name, last_name });

      req.flash('success', 'Registration successful! Check your terminal/email for the verification link.');
      return res.status(302).redirect('/auth/login');
    } catch (error) {
      req.flash('error', error.message);
      req.flash('formData', req.body);
      return res.status(302).redirect('/auth/register');
    }
  }

  // EMAIL VERIFICATION 

  /** GET /auth/verify-email/:token — Verify email address */
  async verifyEmail(req, res) {
    try {
      const token = req.params.token;

      // Validate token format
      if (!token || !/^[a-f0-9]{64}$/.test(token)) {
        req.flash('error', 'Invalid verification token format.');
        return res.status(302).redirect('/auth/login');
      }

      await authService.verifyEmail(token);
      req.flash('success', 'Email verified successfully! You can now log in.');
      return res.status(302).redirect('/auth/login');
    } catch (error) {
      req.flash('error', error.message);
      return res.status(302).redirect('/auth/login');
    }
  }

  /** GET /auth/resend-verification — Show resend form */
  getResendVerification(req, res) {
    return res.status(200).render('auth/resend-verification', { title: 'Resend Verification Email' });
  }

  /** POST /auth/resend-verification — Resend verification email */
  async postResendVerification(req, res) {
    try {
      await authService.resendVerificationEmail(req.body.email);
      req.flash('success', 'Verification email sent! Check your terminal/inbox.');
      return res.status(302).redirect('/auth/login');
    } catch (error) {
      req.flash('error', error.message);
      return res.status(302).redirect('/auth/resend-verification');
    }
  }

  // LOGIN / LOGOUT 

  /** GET /auth/login — Show login form */
  getLogin(req, res) {
    return res.status(200).render('auth/login', {
      title: 'Login',
      formData: req.flash('formData')[0] || {}
    });
  }

  async postLogin(req, res) {
    try {
      const { email, password } = req.body;
      const user = await authService.login(email, password);

      // Generate JWT containing user identity
      const token = generateToken(user);

      // Store JWT in httpOnly cookie (ans this is not accessible by client-side JS)
      setTokenCookie(res, token);

      req.flash('success', `Welcome back, ${user.first_name}!`);
      return res.status(302).redirect('/profile/dashboard');
    } catch (error) {
      req.flash('error', error.message);
      req.flash('formData', { email: req.body.email });
      return res.status(302).redirect('/auth/login');
    }
  }

  logout(req, res) {
    // Clear the JWT cookie
    clearTokenCookie(res);

    // Also destroy express-session (used for flash messages)
    req.session.destroy((err) => {
      if (err) console.error('Session destruction error:', err);
      return res.status(302).redirect('/auth/login');
    });
  }

  // PASSWORD RESET

  /** GET /auth/forgot-password — Show forgot password form */
  getForgotPassword(req, res) {
    return res.status(200).render('auth/forgot-password', { title: 'Forgot Password' });
  }

  /** POST /auth/forgot-password — Send password reset email */
  async postForgotPassword(req, res) {
    try {
      await authService.requestPasswordReset(req.body.email);
      // Always show success (don't reveal whether email exists — security)
      req.flash('success', 'If an account exists, a reset link has been sent. Check your terminal/inbox.');
      return res.status(302).redirect('/auth/login');
    } catch (error) {
      req.flash('error', 'An error occurred. Please try again.');
      return res.status(302).redirect('/auth/forgot-password');
    }
  }

  /** GET /auth/reset-password/:token — Show reset form */
  getResetPassword(req, res) {
    const token = req.params.token;

    // Validate token format before showing form
    if (!token || !/^[a-f0-9]{64}$/.test(token)) {
      req.flash('error', 'Invalid reset token format.');
      return res.status(302).redirect('/auth/forgot-password');
    }

    return res.status(200).render('auth/reset-password', {
      title: 'Reset Password',
      token
    });
  }

  /** POST /auth/reset-password/:token — Process password reset */
  async postResetPassword(req, res) {
    try {
      await authService.resetPassword(req.params.token, req.body.password);
      req.flash('success', 'Password reset successfully! Log in with your new password.');
      return res.status(302).redirect('/auth/login');
    } catch (error) {
      req.flash('error', error.message);
      return res.status(302).redirect(`/auth/reset-password/${req.params.token}`);
    }
  }
}

export default new AuthController();
