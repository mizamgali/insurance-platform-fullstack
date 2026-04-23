const express = require('express');
const { createPayment, getMyPayments, getPayments } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

const router = express.Router();

router.post('/', protect, authorize('customer', 'admin'), createPayment);
router.get('/my', protect, authorize('customer'), getMyPayments);
router.get('/', protect, authorize('admin', 'agent'), getPayments);

module.exports = router;
