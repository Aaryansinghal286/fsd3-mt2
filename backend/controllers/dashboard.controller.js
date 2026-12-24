const Complaint = require('../models/Complaint');

// @desc    Get complaint statistics for the dashboard
// @route   GET /api/dashboard
const getDashboardStats = async (req, res) => {
  try {
    const [total, pending, inProgress, resolved] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: 'Pending' }),
      Complaint.countDocuments({ status: 'In Progress' }),
      Complaint.countDocuments({ status: 'Resolved' }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        total,
        pending,
        inProgress,
        resolved,
      },
    });
  } catch (error) {
    console.error('Dashboard Controller Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve dashboard statistics',
    });
  }
};

module.exports = {
  getDashboardStats,
};
