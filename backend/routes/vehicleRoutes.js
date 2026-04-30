const express = require('express');
const { getVehicles, createVehicle, updateVehicle, deleteVehicle } = require('../controllers/vehicleController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router
	.route('/')
	.get(protect, getVehicles)
	.post(protect, authorize('admin', 'staff'), createVehicle);

router
	.route('/:id')
	.put(protect, authorize('admin', 'staff'), updateVehicle)
	.delete(protect, authorize('admin', 'staff'), deleteVehicle);

module.exports = router;
