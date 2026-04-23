const express = require('express');
const {
  createPolicy,
  getPolicies,
  getMyPolicies,
  getPolicyById,
  updatePolicy
} = require('../controllers/policyController');
const { protect } = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.post('/', protect, authorize('admin', 'agent'), createPolicy);
router.get('/', protect, authorize('admin', 'agent'), getPolicies);
router.get('/my', protect, authorize('customer'), getMyPolicies);
router.get('/:id', protect, validateObjectId('id'), getPolicyById);
router.put('/:id', protect, authorize('admin', 'agent'), validateObjectId('id'), updatePolicy);

module.exports = router;
