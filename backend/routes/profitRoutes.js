const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getProfits, getProfitSummary } = require('../controllers/profitController');

// Admin and staff can view profits
router.get('/', protect, authorize('admin', 'staff'), getProfits);
router.get('/summary', protect, authorize('admin', 'staff'), getProfitSummary);

module.exports = router;
