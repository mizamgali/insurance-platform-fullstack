const asyncHandler = require('express-async-handler');
const Policy = require('../models/Policy');
const User = require('../models/User');

const createPolicy = asyncHandler(async (req, res) => {
  const { policyNumber, customer, type, coverageAmount, premium, status, startDate, endDate, notes } = req.body;

  const customerExists = await User.findById(customer);
  if (!customerExists || customerExists.role !== 'customer') {
    res.status(400);
    throw new Error('A valid customer is required');
  }

  const existingPolicy = await Policy.findOne({ policyNumber });
  if (existingPolicy) {
    res.status(400);
    throw new Error('Policy number already exists');
  }

  const policy = await Policy.create({
    policyNumber,
    customer,
    type,
    coverageAmount,
    premium,
    status,
    startDate,
    endDate,
    notes
  });

  res.status(201).json({ success: true, message: 'Policy created', data: policy });
});

const getPolicies = asyncHandler(async (req, res) => {
  const policies = await Policy.find()
    .populate('customer', 'fullName email role')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: policies.length, data: policies });
});

const getMyPolicies = asyncHandler(async (req, res) => {
  const policies = await Policy.find({ customer: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, count: policies.length, data: policies });
});

const getPolicyById = asyncHandler(async (req, res) => {
  const policy = await Policy.findById(req.params.id).populate('customer', 'fullName email role');

  if (!policy) {
    res.status(404);
    throw new Error('Policy not found');
  }

  if (req.user.role === 'customer' && policy.customer._id.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('You can only view your own policies');
  }

  res.json({ success: true, data: policy });
});

const updatePolicy = asyncHandler(async (req, res) => {
  const policy = await Policy.findById(req.params.id);

  if (!policy) {
    res.status(404);
    throw new Error('Policy not found');
  }

  Object.assign(policy, req.body);
  await policy.save();

  res.json({ success: true, message: 'Policy updated', data: policy });
});

module.exports = {
  createPolicy,
  getPolicies,
  getMyPolicies,
  getPolicyById,
  updatePolicy
};
