const mongoose = require('mongoose');

const profitSchema = mongoose.Schema(
  {
    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: true,
      unique: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    completedDate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Profit = mongoose.model('Profit', profitSchema);
module.exports = Profit;
