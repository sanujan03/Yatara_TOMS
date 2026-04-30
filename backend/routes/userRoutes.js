const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const { getUsers, createUser, updateUser, deleteUser } = require('../controllers/userController');

const router = express.Router();

router
  .route('/')
  .get(protect, authorize('admin', 'staff'), getUsers)
  .post(protect, authorize('admin', 'staff'), createUser);

router
  .route('/:id')
  .put(protect, authorize('admin', 'staff'), updateUser)
  .delete(protect, authorize('admin', 'staff'), deleteUser);

module.exports = router;