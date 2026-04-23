const express = require('express');
const { getUsers, updateUserRole, updateUserStatus } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.get('/', protect, authorize('admin'), getUsers);
router.patch('/:id/role', protect, authorize('admin'), validateObjectId('id'), updateUserRole);
router.patch('/:id/status', protect, authorize('admin'), validateObjectId('id'), updateUserStatus);

module.exports = router;
