const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: [true, "Customer name is required"],
        trim: true,
        minlength: [2, "Customer name must contain at least 2 characters"],
        maxlength: [100, "Customer name cannot exceed 100 characters"]
    },

    email: {
        type: String,
        required: [true, "Email address is required"],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"]
    },

    phone: {
        type: String,
        required: [true, "Contact number is required"],
        trim: true,
        match: [/^\+?[0-9]{10,15}$/, "Phone must contain 10 to 15 digits, optionally starting with +"]
    },

    address: {
        type: String,
        required: [true, "Customer address is required"],
        trim: true,
        minlength: [5, "Address must contain at least 5 characters"],
        maxlength: [300, "Address cannot exceed 300 characters"]
    },

    idProofType: {
        type: String,
        required: [true, "ID proof type is required"],
        enum: {
            values: ["aadhaar", "passport", "driving_license"],
            message: "ID proof type must be aadhaar, passport or driving_license"
        },
        lowercase: true,
        trim: true
    },

    createdAt: {
        type: Date,
        default: Date.now,
        immutable: true
    }
});

module.exports = mongoose.model("Customer", customerSchema);
