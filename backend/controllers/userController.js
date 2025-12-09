// backend/controllers/userController.js
const Complaint = require('../models/Complaint');

// @desc    Get user's complaints
// @route   GET /api/user/:id/complaints
// @access  Private
exports.getUserComplaints = async (req, res, next) => {
  try {
    const userId = req.params.id;

    // Ensure user can only access their own complaints (unless admin)
    if (req.user.id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this resource',
      });
    }

    const { status, category, page = 1, limit = 10 } = req.query;

    // Build filter
    const filter = { userId };
    if (status) filter.status = status;
    if (category) filter.category = category;

    // Pagination
    const skip = (page - 1) * limit;

    const complaints = await Complaint.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Complaint.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: complaints.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};