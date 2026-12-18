const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: [true, "Customer ID is required"]
    },
    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Room",
        required: [true, "Room ID is required"]
    },
    checkInDate: {
        type: Date,
        required: [true, "Check-in date is required"]
    },
    checkOutDate: {
        type: Date,
        required: [true, "Check-out date is required"]
    },
    numberOfGuests: {
        type: Number,
        required: [true, "Number of guests is required"],
        min: [1, "At least one guest is required"],
        validate: {
            validator: Number.isInteger,
            message: "Number of guests must be a whole number"
        }
    },
    totalAmount: {
        type: Number,
        required: true,
        min: [0.01, "Total amount must be greater than zero"]
    },
    bookingStatus: {
        type: String,
        enum: ["confirmed", "cancelled"],
        default: "confirmed"
    },
    bookingDate: {
        type: Date,
        default: Date.now,
        immutable: true
    }
}, { timestamps: false });

module.exports = mongoose.model("Booking", bookingSchema);
