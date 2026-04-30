const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const Profit = require('../models/Profit');
const Booking = require('../models/Booking');
const { createProfitForBooking } = require('../controllers/profitController');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  await Profit.deleteMany({});
  await Booking.deleteMany({});
});

test('createProfitForBooking creates profit and is idempotent', async () => {
  const booking = await Booking.create({
    user: new mongoose.Types.ObjectId(),
    bookingDate: new Date(),
    numberOfPeople: 2,
  });

  const amount = 12345;
  const p1 = await createProfitForBooking(booking._id, amount, new Date());
  expect(p1).toBeTruthy();
  expect(Number(p1.amount)).toBe(amount);

  // Calling again returns existing and does not create duplicate
  const p2 = await createProfitForBooking(booking._id, amount, new Date());
  expect(p2._id.toString()).toBe(p1._id.toString());

  const count = await Profit.countDocuments({ bookingId: booking._id });
  expect(count).toBe(1);
});
