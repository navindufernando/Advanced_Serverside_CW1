import biddingService from '../services/BiddingService.js';
import profileRepository from '../repositories/ProfileRepository.js';

class ApiBiddingController {

  async getBidStatus(req, res) {
    try {
      const status = await biddingService.getBidStatus(req.user.id);
      return res.status(200).json({ success: true, data: status });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * POST /api/v1/bids
   */
  async placeBid(req, res) {
    try {
      const result = await biddingService.placeBid(req.user.id, parseFloat(req.body.amount));
      return res.status(201).json({
        success: true,
        message: result.message,
        data: result.bid
      });
    } catch (error) {
      const status = error.message.includes('maximum') ? 403
        : error.message.includes('closed') ? 403
        : 400;
      return res.status(status).json({ success: false, message: error.message });
    }
  }

  /**
   * PUT /api/v1/bids
   */
  async updateBid(req, res) {
    try {
      const result = await biddingService.updateBid(req.user.id, parseFloat(req.body.amount));
      return res.status(200).json({
        success: true,
        message: result.message,
        data: result.bid
      });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  /**
   * DELETE /api/v1/bids/:id
   */
  async cancelBid(req, res) {
    try {
      const result = await biddingService.cancelBid(req.user.id, parseInt(req.params.id));
      return res.status(200).json({ success: true, message: result.message });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  /**
   * GET /api/v1/bids/history
   */
  async getHistory(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const history = await biddingService.getUserBidHistory(req.user.id, page);
      return res.status(200).json({
        success: true,
        data: {
          bids: history.rows,
          total: history.count,
          page,
          totalPages: Math.ceil(history.count / 20)
        }
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * GET /api/v1/bids/monthly status
   */
  async getMonthlyStatus(req, res) {
    try {
      const status = await biddingService.checkMonthlyLimit(req.user.id);
      return res.status(200).json({ success: true, data: status });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * GET /api/v1/bids/tomorrow
   */
  async getTomorrowSlot(req, res) {
    try {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowDate = tomorrow.toISOString().split('T')[0];

      const now = new Date();
      const biddingOpen = now.getHours() < 18; // Open before 6 PM

      const bidStatus = await biddingService.getBidStatus(req.user.id);

      return res.status(200).json({
        success: true,
        data: {
          slotDate: tomorrowDate,
          biddingOpen,
          cutoffTime: '18:00 (6 PM)',
          winnerAnnouncedAt: '00:00 (Midnight)',
          yourBid: bidStatus.hasBid
            ? { amount: bidStatus.amount, isWinning: bidStatus.isWinning }
            : null,
          message: biddingOpen
            ? `Bidding is open for ${tomorrowDate}. Closes at 6 PM.`
            : 'Bidding is closed for today. Winner will be announced at midnight.'
        }
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * POST /api/v1/bids/university event
   */
  async markUniversityEventAttendance(req, res) {
    try {
      await profileRepository.updateProfile(req.user.id, {
        attended_university_event: true
      });

      const status = await biddingService.checkMonthlyLimit(req.user.id);

      return res.status(200).json({
        success: true,
        message: 'University event attendance recorded. You now have an additional bid slot this month.',
        data: status
      });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }
}

export default new ApiBiddingController();
