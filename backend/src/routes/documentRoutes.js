const express = require('express');
const { createDocument, getDocumentsByClaim } = require('../controllers/documentController');
const { protect } = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');
const validateObjectId = require('../middleware/validateObjectId');

const router = express.Router();

router.post('/', protect, authorize('customer', 'admin', 'agent'), createDocument);
router.get('/claim/:claimId', protect, authorize('customer', 'admin', 'agent'), validateObjectId('claimId'), getDocumentsByClaim);

module.exports = router;
