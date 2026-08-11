const Certificate = require('../models/Certificate');
const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// @desc    Get User Certificates
// @route   GET /api/certificates
// @access  Private
exports.getUserCertificates = catchAsync(async (req, res, next) => {
  const certificates = await Certificate.find({ user: req.user.id }).sort('-issueDate');

  res.status(200).json({
    status: 'success',
    results: certificates.length,
    data: { certificates },
  });
});

// @desc    Generate Certificate
// @route   POST /api/certificates/generate
// @access  Private
exports.generateCertificate = catchAsync(async (req, res, next) => {
  const { title, category, score } = req.body;

  const certificateCode = `EKRIDA-CERT-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

  const certificate = await Certificate.create({
    user: req.user.id,
    title: title || 'Mastery of Gamified Learning',
    category: category || 'General Knowledge',
    score: score || 95,
    certificateCode,
  });

  res.status(201).json({
    status: 'success',
    message: 'Certificate generated successfully!',
    data: { certificate },
  });
});
