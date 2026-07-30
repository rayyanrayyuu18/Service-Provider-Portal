const Provider = require("../models/Provider");

// ==============================
// Add Provider
// ==============================
const addProvider = async (req, res) => {
  try {
    const providerData = {
      ...req.body,
    };

    if (req.user) {
      providerData.user = req.user.id;
    }

    const provider = await Provider.create(providerData);

    res.status(201).json({
      success: true,
      message: "Provider added successfully",
      provider,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Get All Providers
// ==============================
const getProviders = async (req, res) => {
  try {
    const { category, status, location } = req.query;

    let query = {};

    if (category) query.category = category;

    if (status) query.status = status;

    if (location) {
      query.address = {
        $regex: location,
        $options: "i",
      };
    }

    const providers = await Provider.find(query)
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: providers.length,
      providers,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Get Logged-in Provider Application
// ==============================
const getMyApplication = async (req, res) => {
  try {
    const provider = await Provider.findOne({
      user: req.user.id,
    }).populate("user", "name email role");

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "No application found",
      });
    }

    res.status(200).json({
      success: true,
      provider,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Get Provider By ID
// ==============================
const getProviderById = async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id).populate(
      "user",
      "name email role"
    );

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    res.status(200).json({
      success: true,
      provider,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Update Provider
// ==============================
const updateProvider = async (req, res) => {
  try {
    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).populate("user", "name email role");

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Provider updated successfully",
      provider,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==============================
// Delete Provider
// ==============================
const deleteProvider = async (req, res) => {
  try {
    const provider = await Provider.findByIdAndDelete(req.params.id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Provider deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addProvider,
  getProviders,
  getMyApplication,
  getProviderById,
  updateProvider,
  deleteProvider,
};