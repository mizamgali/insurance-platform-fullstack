const express = require('express');
const { getMyNotifications, markNotificationRead } = require('../controllers/notificationController');
const { protect } = require('../middleware/authMiddleware');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.get('/my', protect, getMyNotifications);
router.patch('/:id/read', protect, validateObjectId('id'), markNotificationRead);

module.exports = router;
