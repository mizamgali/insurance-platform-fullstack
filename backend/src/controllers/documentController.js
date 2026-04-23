const asyncHandler = require('express-async-handler');
const Document = require('../models/Document');
const Claim = require('../models/Claim');

const createDocument = asyncHandler(async (req, res) => {
  const { claim, fileName, fileUrl, fileType } = req.body;

  const matchedClaim = await Claim.findById(claim);
  if (!matchedClaim) {
    res.status(404);
    throw new Error('Claim not found');
  }

  if (req.user.role === 'customer' && matchedClaim.customer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only upload documents for your own claim');
  }

  const document = await Document.create({
    customer: matchedClaim.customer,
    claim,
    fileName,
    fileUrl,
    fileType
  });

  res.status(201).json({ success: true, message: 'Document added', data: document });
});

const getDocumentsByClaim = asyncHandler(async (req, res) => {
  const claim = await Claim.findById(req.params.claimId);
  if (!claim) {
    res.status(404);
    throw new Error('Claim not found');
  }

  if (req.user.role === 'customer' && claim.customer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only view documents for your own claim');
  }

  const documents = await Document.find({ claim: req.params.claimId }).sort({ createdAt: -1 });
  res.json({ success: true, count: documents.length, data: documents });
});

module.exports = { createDocument, getDocumentsByClaim };
