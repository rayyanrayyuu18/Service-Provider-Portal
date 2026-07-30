const Provider = require("../models/Provider");

const uploadDocuments = async (req, res) => {
  try {

    const userId = req.user.id;

    const provider = await Provider.findOne({ user: userId });

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider profile not found",
      });
    }

    if (req.files.aadhar) {
      provider.aadhaar = req.files.aadhar[0].filename;
    }

    if (req.files.pan) {
      provider.pan = req.files.pan[0].filename;
    }

    if (req.files.experience) {
      provider.experienceCertificate =
        req.files.experience[0].filename;
    }

    await provider.save();

    res.status(200).json({
      success: true,
      message: "Documents Uploaded Successfully",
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

module.exports = {
  uploadDocuments,
};