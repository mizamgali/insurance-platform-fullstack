const express = require('express');
const {
  createClaim,
  getClaims,
  getMyClaims,
  updateClaimStatus
} = require('../controllers/claimController');
const { protect } = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.post('/', protect, authorize('customer'), createClaim);
router.get('/', protect, authorize('admin', 'agent'), getClaims);
router.get('/my', protect, authorize('customer'), getMyClaims);
router.patch('/:id/status', protect, authorize('admin', 'agent'), validateObjectId('id'), updateClaimStatus);

module.exports = router;
