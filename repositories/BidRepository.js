import { Bid, User, Profile } from "../models/index.js";
import { Op, literal } from "sequelize";

class BidRepository {
  async create(bidData) {
    return await Bid.create(bidData);
  }

  async findUserBidForDate(userId, biddingDate) {
    return await Bid.findOne({
      where: {
        user_id: userId,
        bidding_date: biddingDate,
        status: { [Op.ne]: "cancelled" },
      },
    });
  }

  async deleteCancelledBidsForDate(userId, biddingDate) {
    return await Bid.destroy({
      where: {
        user_id: userId,
        bidding_date: biddingDate,
        status: "cancelled",
      },
    });
  }

  async findHighestBidForDate(biddingDate) {
    return await Bid.findOne({
      where: { bidding_date: biddingDate, status: "active" },
      order: [["amount", "DESC"]],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "first_name", "last_name", "email"],
        },
      ],
    });
  }

  async findAllBidsForDate(biddingDate) {
    return await Bid.findAll({
      where: { bidding_date: biddingDate, status: "active" },
      order: [["amount", "DESC"]],
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "first_name", "last_name"],
        },
      ],
    });
  }

  async updateBidAmount(bidId, newAmount) {
    const bid = await Bid.findByPk(bidId);
    if (!bid) return null;
    return await bid.update({ amount: newAmount });
  }

  async cancelBid(bidId, userId) {
    const bid = await Bid.findOne({ where: { id: bidId, user_id: userId } });
    if (!bid) return null;
    return await bid.update({ status: "cancelled", cancelled_at: new Date() });
  }

  async markAsWinner(bidId) {
    return await Bid.update(
      { status: "won", is_winner: true },
      { where: { id: bidId } }
    );
  }

  async markLosers(biddingDate, winnerBidId) {
    return await Bid.update(
      { status: "lost" },
      {
        where: {
          bidding_date: biddingDate,
          status: "active",
          id: { [Op.ne]: winnerBidId },
        },
      }
    );
  }

  async isUserWinning(userId, biddingDate) {
    const highestBid = await this.findHighestBidForDate(biddingDate);
    if (!highestBid) return false;
    return highestBid.user_id === userId;
  }

  async findUserBidHistory(userId, options = {}) {
    const { page = 1, limit = 20 } = options;
    return await Bid.findAndCountAll({
      where: { user_id: userId },
      order: [["created_at", "DESC"]],
      limit,
      offset: (page - 1) * limit,
    });
  }

  async countMonthlyWins(userId) {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    return await Bid.count({
      where: {
        user_id: userId,
        status: "won",
        bidding_date: {
          [Op.between]: [
            firstDayOfMonth.toISOString().split("T")[0],
            lastDayOfMonth.toISOString().split("T")[0],
          ],
        },
      },
    });
  }

  async findById(id) {
    return await Bid.findByPk(id, {
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "first_name", "last_name", "email"],
        },
      ],
    });
  }
}

export default new BidRepository();
