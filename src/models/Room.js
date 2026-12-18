const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
    roomNumber: {
        type: String,
        required: [true, "Room number is required"],
        unique: true,
        trim: true
    },

    roomType: {
        type: String,
        required: [true, "Room type is required"],
        enum: {
            values: ["single", "double", "deluxe"],
            message: "Room type must be single, double or deluxe"
        },
        lowercase: true,
        trim: true
    },

    pricePerNight: {
        type: Number,
        required: [true, "Price per night is required"],
        min: [0.01, "Price must be greater than zero"]
    },

    capacity: {
        type: Number,
        required: [true, "Room capacity is required"],
        min: [1, "Capacity must be at least 1"],
        validate: {
            validator: Number.isInteger,
            message: "Capacity must be a whole number"
        }
    },

    amenities: {
        type: [{
            type: String,
            trim: true
        }],
        default: [],
        validate: {
            validator: function (items) {
                return items.every(item => item.length > 0);
            },
            message: "Amenities cannot contain empty values"
        }
    },

    status: {
        type: String,
        enum: {
            values: ["available", "maintenance"],
            message: "Status must be available or maintenance"
        },
        default: "available",
        lowercase: true,
        trim: true
    },

    createdAt: {
        type: Date,
        default: Date.now,
        immutable: true
    }
});

const Room = mongoose.model("Room", roomSchema);

module.exports = Room;
