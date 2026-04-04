import biddingService from '../services/BiddingService.js';

class BiddingController {
  /**
   * GET /bidding - Bidding dashboard
   */
  async getDashboard(req, res) {
    try {
      const userId = req.session.userId;
      const bidStatus = await biddingService.getBidStatus(userId);
      const monthlyLimit = await biddingService.checkMonthlyLimit(userId);
      const history = await biddingService.getUserBidHistory(userId);

      res.render('bidding/dashboard', {
        title: 'Bidding Dashboard',
        bidStatus,
        monthlyLimit,
        history: history.rows,
        totalBids: history.count
      });
    } catch (error) {
      req.flash('error', 'Error loading bidding dashboard');
      res.redirect('/profile/dashboard');
    }
  }

  /**
   * POST /bidding/place - Place a new bid
   */
  async placeBid(req, res) {
    try {
      const result = await biddingService.placeBid(req.session.userId, parseFloat(req.body.amount));
      req.flash('success', result.message);
      res.redirect('/bidding');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/bidding');
    }
  }

  /**
   * POST /bidding/update - Update existing bid (increase only)
   */
  async updateBid(req, res) {
    try {
      const result = await biddingService.updateBid(req.session.userId, parseFloat(req.body.amount));
      req.flash('success', result.message);
      res.redirect('/bidding');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/bidding');
    }
  }

  /**
   * POST /bidding/cancel/:id - Cancel a bid
   */
  async cancelBid(req, res) {
    try {
      const result = await biddingService.cancelBid(req.session.userId, parseInt(req.params.id));
      req.flash('success', result.message);
      res.redirect('/bidding');
    } catch (error) {
      req.flash('error', error.message);
      res.redirect('/bidding');
    }
  }

  /**
   * GET /bidding/history - Full bid history
   */
  async getHistory(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const history = await biddingService.getUserBidHistory(req.session.userId, page);

      res.render('bidding/history', {
        title: 'Bid History',
        bids: history.rows,
        totalBids: history.count,
        currentPage: page,
        totalPages: Math.ceil(history.count / 20)
      });
    } catch (error) {
      req.flash('error', 'Error loading bid history');
      res.redirect('/bidding');
    }
  }

  /**
   * GET /bidding/monthly-status - View monthly limit status
   */
  async getMonthlyStatus(req, res) {
    try {
      const status = await biddingService.checkMonthlyLimit(req.session.userId);
      res.render('bidding/monthly-status', {
        title: 'Monthly Limit Status',
        status
      });
    } catch (error) {
      req.flash('error', 'Error loading monthly status');
      res.redirect('/bidding');
    }
  }
}

export default new BiddingController();
