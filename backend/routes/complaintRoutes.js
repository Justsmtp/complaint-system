// backend/routes/complaintRoutes.js
const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getAllComplaints,
  getComplaint,
  updateComplaint,
  updateComplaintStatus,
  deleteComplaint,
} = require('../controllers/complaintController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public/User routes
router.post('/', protect, upload.single('image'), createComplaint);
router.get('/:id', protect, getComplaint);

// Admin routes
router.get('/', protect, adminOnly, getAllComplaints);
router.put('/:id', protect, adminOnly, updateComplaint);
router.put('/:id/status', protect, adminOnly, updateComplaintStatus);
router.delete('/:id', protect, adminOnly, deleteComplaint);

module.exports = router;