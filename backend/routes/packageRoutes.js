const express = require('express');
const { getPackages, createPackage, updatePackage, deletePackage } = require('../controllers/packageController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router
	.route('/')
	.get(protect, getPackages)
	.post(protect, authorize('admin', 'staff'), createPackage);

router
	.route('/:id')
	.put(protect, authorize('admin', 'staff'), updatePackage)
	.delete(protect, authorize('admin', 'staff'), deletePackage);

module.exports = router;
