const asyncHandler = require('express-async-handler');
const Notification = require('../models/Notification');

const getMyNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: notifications.length, data: notifications });
});

const markNotificationRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);

  if (!notification) {
    res.status(404);
    throw new Error('Notification not found');
  }

  if (notification.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only update your own notifications');
  }

  notification.isRead = true;
  await notification.save();

  res.json({ success: true, message: 'Notification marked as read', data: notification });
});

module.exports = { getMyNotifications, markNotificationRead };
