const asyncHandler = require('express-async-handler');
const User = require('../models/User');

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json({ success: true, count: users.length, data: users });
});

const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  const allowedRoles = ['customer', 'agent', 'admin'];

  if (!allowedRoles.includes(role)) {
    res.status(400);
    throw new Error('Invalid role value');
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.role = role;
  await user.save();

  res.json({ success: true, message: 'User role updated', data: user });
});

const updateUserStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;

  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.isActive = Boolean(isActive);
  await user.save();

  res.json({ success: true, message: 'User status updated', data: user });
});

module.exports = { getUsers, updateUserRole, updateUserStatus };
