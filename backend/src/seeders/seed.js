require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Policy = require('../models/Policy');
const Claim = require('../models/Claim');
const Payment = require('../models/Payment');
const Document = require('../models/Document');
const Notification = require('../models/Notification');

const seed = async () => {
  try {
    await connectDB();

    await Promise.all([
      User.deleteMany(),
      Policy.deleteMany(),
      Claim.deleteMany(),
      Payment.deleteMany(),
      Document.deleteMany(),
      Notification.deleteMany()
    ]);

    const admin = await User.create({
      fullName: 'Admin User',
      email: 'admin@insurance.com',
      password: 'Admin123!',
      role: 'admin'
    });

    const agent = await User.create({
      fullName: 'Agent User',
      email: 'agent@insurance.com',
      password: 'Agent123!',
      role: 'agent'
    });

    const customer = await User.create({
      fullName: 'Customer User',
      email: 'customer@insurance.com',
      password: 'Customer123!',
      role: 'customer'
    });

    const policy = await Policy.create({
      policyNumber: 'POL-1001',
      customer: customer._id,
      type: 'auto',
      coverageAmount: 50000,
      premium: 220,
      status: 'active',
      startDate: new Date('2026-01-01'),
      endDate: new Date('2026-12-31'),
      notes: 'Demo seeded policy'
    });

    const claim = await Claim.create({
      claimNumber: 'CLM-1001',
      customer: customer._id,
      policy: policy._id,
      description: 'Minor accident damage',
      incidentDate: new Date('2026-03-15'),
      amountRequested: 2500,
      status: 'under_review',
      assignedAgent: agent._id
    });

    await Payment.create({
      customer: customer._id,
      policy: policy._id,
      amount: 220,
      status: 'paid',
      method: 'card',
      referenceNumber: 'PAY-1001'
    });

    await Document.create({
      customer: customer._id,
      claim: claim._id,
      fileName: 'accident-report.pdf',
      fileUrl: 'https://example.com/accident-report.pdf',
      fileType: 'application/pdf'
    });

    await Notification.create({
      user: customer._id,
      message: 'Welcome to the Insurance Platform demo data.',
      type: 'info'
    });

    console.log('Seed data inserted successfully');
    console.log('Admin: admin@insurance.com / Admin123!');
    console.log('Agent: agent@insurance.com / Agent123!');
    console.log('Customer: customer@insurance.com / Customer123!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
};

seed();
