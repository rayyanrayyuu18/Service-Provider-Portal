const mongoose = require("mongoose");

const providerSchema = new mongoose.Schema(
  {
    // Logged-in User
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Service Details
    serviceName: {
      type: String,
      required: [true, "Service name is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },

    // Skills
    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    experience: {
      type: Number,
      required: [true, "Experience is required"],
      min: 0,
    },

    // Contact Details
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
    },

    // Pricing
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },

    // Profile Image
    image: {
      type: String,
      default: "",
    },

    // Verification Documents
    aadhaar: {
      type: String,
      default: "",
    },

    pan: {
      type: String,
      default: "",
    },

    experienceCertificate: {
      type: String,
      default: "",
    },

    // Availability
    available: {
      type: Boolean,
      default: true,
    },

    // Application Status
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },

    // Admin Remark
    rejectionRemark: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Provider", providerSchema);