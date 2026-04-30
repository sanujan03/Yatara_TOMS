const Profit = require('../models/Profit');

// Create profit record (internal use) - idempotent by bookingId
const createProfitForBooking = async (bookingId, amount, completedDate) => {
  if (!bookingId || amount === undefined || amount === null) return null;

  // Avoid duplicate profits for same booking
  const existing = await Profit.findOne({ bookingId });
  if (existing) return existing;

  const profit = await Profit.create({ bookingId, amount, completedDate: completedDate || Date.now() });
  return profit;
};

// GET /api/profits - return all profits (admin/staff)
const getProfits = async (req, res) => {
  const profits = await Profit.find({}).populate('bookingId', 'user package totalPrice bookingDate');
  res.json(profits);
};

// GET /api/profits/summary - return aggregate summary (total amount and count)
const getProfitSummary = async (req, res) => {
  const result = await Profit.aggregate([
    {
      $group: {
        _id: null,
        totalAmount: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
  ]);

  const summary = result[0] || { totalAmount: 0, count: 0 };
  res.json({ totalAmount: summary.totalAmount || 0, count: summary.count || 0 });
};

module.exports = { createProfitForBooking, getProfits, getProfitSummary };
