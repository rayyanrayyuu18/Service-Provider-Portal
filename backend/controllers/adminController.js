const Provider = require("../models/Provider");

// ==============================
// Get All Providers
// ==============================
const getAllProviders = async (req, res) => {
  try {
    const providers = await Provider.find().populate(
      "user",
      "name email role"
    );

    res.status(200).json({
      success: true,
      count: providers.length,
      providers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Approve Provider
// ==============================
const approveProvider = async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    provider.status = "Approved";
    provider.rejectionRemark = "";

    await provider.save();

    res.status(200).json({
      success: true,
      message: "Provider approved successfully",
      provider,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Reject Provider
// ==============================
const rejectProvider = async (req, res) => {
  try {
    console.log("Request Body:", req.body);
    console.log("Remark:", req.body.rejectionRemark);

    const provider = await Provider.findById(req.params.id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    provider.status = "Rejected";
    provider.rejectionRemark = req.body.rejectionRemark;

    await provider.save();

    res.status(200).json({
      success: true,
      message: "Provider rejected successfully",
      provider,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ==============================
// Dashboard Statistics
// ==============================
const dashboardStats = async (req, res) => {
  try {
    const totalProviders = await Provider.countDocuments();

    const approved = await Provider.countDocuments({
      status: "Approved",
    });

    const pending = await Provider.countDocuments({
      status: "Pending",
    });

    const rejected = await Provider.countDocuments({
      status: "Rejected",
    });

    res.status(200).json({
      success: true,
      totalProviders,
      approved,
      pending,
      rejected,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllProviders,
  approveProvider,
  rejectProvider,
  dashboardStats,
};