import bidRepository from "../repositories/BidRepository.js";
import profileRepository from "../repositories/ProfileRepository.js";
import emailService from "./EmailService.js";
import config from "../config/app.js";

class BiddingService {
  async placeBid(userId, amount) {
    // Check if bidding is still open and before 6 PM cutoff
    this._checkBiddingOpen();

    const tomorrow = this._getTomorrowDate();

    // Check monthly win limit
    const canBid = await this.checkMonthlyLimit(userId);
    if (!canBid.allowed) {
      throw new Error(canBid.message);
    }

    // Check if user already has an active bid for this date
    const existingBid = await bidRepository.findUserBidForDate(
      userId,
      tomorrow
    );
    if (existingBid) {
      throw new Error(
        "You already have an active bid for tomorrow. Use the update option to increase your bid."
      );
    }

    if (amount <= 0) {
      throw new Error("Bid amount must be greater than zero");
    }

    await bidRepository.deleteCancelledBidsForDate(userId, tomorrow);

    const bid = await bidRepository.create({
      user_id: userId,
      amount,
      bidding_date: tomorrow,
      status: "active",
    });

    return {
      bid,
      message:
        "Bid placed successfully. Bidding closes at 6 PM. Winner announced at midnight.",
    };
  }

  async updateBid(userId, newAmount) {
    this._checkBiddingOpen();

    const tomorrow = this._getTomorrowDate();

    const existingBid = await bidRepository.findUserBidForDate(
      userId,
      tomorrow
    );
    if (!existingBid) {
      throw new Error(
        "You do not have an active bid to update. Place a new bid first."
      );
    }

    if (newAmount <= existingBid.amount) {
      throw new Error(
        `New bid must be higher than your current bid of £${existingBid.amount}. Bids can only be increased, not decreased.`
      );
    }

    const updatedBid = await bidRepository.updateBidAmount(
      existingBid.id,
      newAmount
    );

    return {
      bid: updatedBid,
      message: "Bid updated successfully. Bids can only be increased.",
    };
  }

  async cancelBid(userId, bidId) {
    this._checkBiddingOpen();

    const bid = await bidRepository.findById(bidId);
    if (!bid || bid.user_id !== userId) {
      throw new Error("Bid not found");
    }

    if (bid.status !== "active") {
      throw new Error("Only active bids can be cancelled");
    }

    await bidRepository.cancelBid(bidId, userId);
    return { message: "Bid cancelled successfully. You can place a new bid." };
  }

  async getBidStatus(userId) {
    const tomorrow = this._getTomorrowDate();
    const userBid = await bidRepository.findUserBidForDate(userId, tomorrow);

    if (!userBid) {
      return {
        hasBid: false,
        message: "You have not placed a bid for tomorrow's slot.",
        biddingDate: tomorrow,
        biddingOpen: this._isBiddingOpen(),
      };
    }

    const isWinning = await bidRepository.isUserWinning(userId, tomorrow);

    return {
      hasBid: true,
      bidId: userBid.id,
      amount: userBid.amount,
      status: userBid.status,
      isWinning,
      message: isWinning
        ? "You are currently in the winning position!"
        : "You are not currently winning. Consider increasing your bid.",
      biddingDate: tomorrow,
      biddingOpen: this._isBiddingOpen(),
    };
  }

  async checkMonthlyLimit(userId) {
    const monthlyWins = await bidRepository.countMonthlyWins(userId);
    const profileData = await profileRepository.getMonthlyAppearanceCount(
      userId
    );

    // Max 3 wins per month, or 4 if attended a university event
    const maxAllowed = profileData?.attended_university_event
      ? config.maxMonthlyWins + 1
      : config.maxMonthlyWins;

    if (monthlyWins >= maxAllowed) {
      return {
        allowed: false,
        message: `You have reached the maximum of ${maxAllowed} wins this month.${
          !profileData?.attended_university_event
            ? " Attending a university event grants one additional slot."
            : ""
        }`,
        currentWins: monthlyWins,
        maxWins: maxAllowed,
      };
    }

    return {
      allowed: true,
      currentWins: monthlyWins,
      maxWins: maxAllowed,
      remaining: maxAllowed - monthlyWins,
    };
  }

  async selectDailyWinner() {
    const today = new Date().toISOString().split("T")[0];
    console.log(`[BiddingService] Selecting winner for ${today}...`);

    const winningBid = await bidRepository.findHighestBidForDate(today);

    if (!winningBid) {
      console.log("[BiddingService] No bids found for today.");
      return null;
    }

    await bidRepository.markAsWinner(winningBid.id);
    await bidRepository.markLosers(today, winningBid.id);
    await profileRepository.resetAlumniOfTheDay();
    await profileRepository.setAlumniOfTheDay(winningBid.user_id);

    if (winningBid.user) {
      await emailService.sendBidNotification(
        winningBid.user,
        "won",
        winningBid.amount,
        today
      );
    }

    const allBids = await bidRepository.findAllBidsForDate(today);
    for (const bid of allBids) {
      if (bid.id !== winningBid.id && bid.user) {
        await emailService.sendBidNotification(
          bid.user,
          "lost",
          bid.amount,
          today
        );
      }
    }

    console.log(
      `[BiddingService] Winner: User ${winningBid.user_id} with £${winningBid.amount}`
    );
    return { winner: winningBid, date: today };
  }

  async getUserBidHistory(userId, page = 1) {
    return await bidRepository.findUserBidHistory(userId, { page, limit: 20 });
  }

  async getAlumniOfTheDay() {
    return await profileRepository.findAlumniOfTheDay();
  }

  _checkBiddingOpen() {
    if (!this._isBiddingOpen()) {
      throw new Error(
        "Bidding is closed for today. Bidding opens again tomorrow and closes at 6 PM."
      );
    }
  }

  _isBiddingOpen() {
    const now = new Date();
    return now.getHours() < config.biddingCutoffHour;
  }

  _getTomorrowDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  }
}

export default new BiddingService();
