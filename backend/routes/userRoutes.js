// backend/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getUserComplaints } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:id/complaints', protect, getUserComplaints);

module.exports = router;