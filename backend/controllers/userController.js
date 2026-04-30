const User = require('../models/User');

const managedRoles = ['customer', 'staff'];

const serializeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

// @desc    Get manageable users for the signed-in role
// @route   GET /api/users
// @access  Private/Admin/Staff
const getUsers = async (req, res) => {
  const roles = req.user.role === 'admin' ? managedRoles : ['customer'];
  const users = await User.find({ role: { $in: roles } }).select('-password').sort({ createdAt: -1 });

  res.json(users.map(serializeUser));
};

// @desc    Create a manageable user
// @route   POST /api/users
// @access  Private/Admin/Staff
const createUser = async (req, res) => {
  const { name, email, password, phone, role } = req.body;

  if (req.user.role === 'staff' && role && role !== 'customer') {
    return res.status(403).json({ message: 'Staff can only create customers' });
  }

  if (req.user.role === 'admin' && role && !managedRoles.includes(role)) {
    return res.status(400).json({ message: 'Admin can only create customers or staff' });
  }

  if (role === 'admin') {
    return res.status(403).json({ message: 'Admin accounts cannot be created from this panel' });
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const user = await User.create({
    name,
    email,
    password,
    phone,
    role: req.user.role === 'admin' ? role || 'customer' : 'customer',
  });

  res.status(201).json(serializeUser(user));
};

// @desc    Update a manageable user
// @route   PUT /api/users/:id
// @access  Private/Admin/Staff
const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  if (user.role === 'admin') {
    return res.status(403).json({ message: 'Admin accounts cannot be modified from this panel' });
  }

  if (req.user.role === 'staff' && user.role !== 'customer') {
    return res.status(403).json({ message: 'Staff can only edit customers' });
  }

  const { name, email, password, phone, role } = req.body;

  if (email && email !== user.email) {
    const emailTaken = await User.findOne({ email });
    if (emailTaken) {
      return res.status(400).json({ message: 'Email already in use' });
    }
  }

  if (role && !managedRoles.includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }

  if (req.user.role === 'staff' && role && role !== 'customer') {
    return res.status(403).json({ message: 'Staff can only assign customers' });
  }

  user.name = name ?? user.name;
  user.email = email ?? user.email;
  user.phone = phone ?? user.phone;
  user.role = req.user.role === 'admin' ? (role || user.role) : 'customer';

  if (password) {
    user.password = password;
  }

  const updatedUser = await user.save();
  res.json(serializeUser(updatedUser));
};

// @desc    Delete a manageable user
// @route   DELETE /api/users/:id
// @access  Private/Admin/Staff
const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  if (user.role === 'admin') {
    return res.status(403).json({ message: 'Admin accounts cannot be deleted from this panel' });
  }

  if (req.user.role === 'staff' && user.role !== 'customer') {
    return res.status(403).json({ message: 'Staff can only delete customers' });
  }

  await user.deleteOne();
  res.json({ message: 'User removed' });
};

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
};