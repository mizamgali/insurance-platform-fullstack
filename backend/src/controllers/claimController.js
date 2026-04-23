const asyncHandler = require('express-async-handler');
const Claim = require('../models/Claim');
const Policy = require('../models/Policy');
const Notification = require('../models/Notification');

const createClaim = asyncHandler(async (req, res) => {
  const { claimNumber, policy, description, incidentDate, amountRequested } = req.body;

  const existingClaim = await Claim.findOne({ claimNumber });
  if (existingClaim) {
    res.status(400);
    throw new Error('Claim number already exists');
  }

  const matchedPolicy = await Policy.findById(policy);
  if (!matchedPolicy) {
    res.status(404);
    throw new Error('Policy not found');
  }

  if (matchedPolicy.customer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only create claims for your own policy');
  }

  if (matchedPolicy.status !== 'active') {
    res.status(400);
    throw new Error('Claims can only be submitted for active policies');
  }

  const claim = await Claim.create({
    claimNumber,
    customer: req.user._id,
    policy,
    description,
    incidentDate,
    amountRequested
  });

  await Notification.create({
    user: req.user._id,
    message: `Claim ${claim.claimNumber} was submitted successfully.`,
    type: 'success'
  });

  res.status(201).json({ success: true, message: 'Claim submitted', data: claim });
});

const getClaims = asyncHandler(async (req, res) => {
  const claims = await Claim.find()
    .populate('customer', 'fullName email')
    .populate('policy', 'policyNumber type status')
    .populate('assignedAgent', 'fullName email role')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: claims.length, data: claims });
});

const getMyClaims = asyncHandler(async (req, res) => {
  const claims = await Claim.find({ customer: req.user._id })
    .populate('policy', 'policyNumber type status')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: claims.length, data: claims });
});

const updateClaimStatus = asyncHandler(async (req, res) => {
  const { status, resolutionNotes, assignedAgent } = req.body;
  const allowedStatuses = ['submitted', 'under_review', 'approved', 'rejected'];

  if (status && !allowedStatuses.includes(status)) {
    res.status(400);
    throw new Error('Invalid claim status');
  }

  const claim = await Claim.findById(req.params.id);
  if (!claim) {
    res.status(404);
    throw new Error('Claim not found');
  }

  if (status) claim.status = status;
  if (resolutionNotes !== undefined) claim.resolutionNotes = resolutionNotes;
  if (assignedAgent !== undefined) claim.assignedAgent = assignedAgent || null;

  await claim.save();

  await Notification.create({
    user: claim.customer,
    message: `Claim ${claim.claimNumber} status changed to ${claim.status}.`,
    type: claim.status === 'approved' ? 'success' : 'info'
  });

  res.json({ success: true, message: 'Claim updated', data: claim });
});

module.exports = { createClaim, getClaims, getMyClaims, updateClaimStatus };
