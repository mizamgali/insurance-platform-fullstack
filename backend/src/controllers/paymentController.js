const asyncHandler = require('express-async-handler');
const Payment = require('../models/Payment');
const Policy = require('../models/Policy');

const createPayment = asyncHandler(async (req, res) => {
  const { policy, amount, status, method, referenceNumber } = req.body;

  if (!amount || Number(amount) <= 0) {
    res.status(400);
    throw new Error('Payment amount must be greater than zero');
  }

  const matchedPolicy = await Policy.findById(policy);
  if (!matchedPolicy) {
    res.status(404);
    throw new Error('Policy not found');
  }

  if (
    req.user.role === 'customer' &&
    matchedPolicy.customer.toString() !== req.user._id.toString()
  ) {
    res.status(403);
    throw new Error('You can only pay for your own policy');
  }

  const payment = await Payment.create({
    customer: matchedPolicy.customer,
    policy,
    amount,
    status,
    method,
    referenceNumber
  });

  res.status(201).json({ success: true, message: 'Payment recorded', data: payment });
});

const getMyPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find({ customer: req.user._id })
    .populate('policy', 'policyNumber type premium status')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: payments.length, data: payments });
});

const getPayments = asyncHandler(async (req, res) => {
  const payments = await Payment.find()
    .populate('customer', 'fullName email')
    .populate('policy', 'policyNumber type premium status')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: payments.length, data: payments });
});

module.exports = { createPayment, getMyPayments, getPayments };
