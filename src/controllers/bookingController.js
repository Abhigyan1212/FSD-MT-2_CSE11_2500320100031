const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Customer = require("../models/Customer");
const Room = require("../models/Room");

const populateBooking = (query) => query
    .populate("customerId", "customerName email phone")
    .populate("roomId", "roomNumber roomType pricePerNight capacity");

const createBooking = async (req, res, next) => {
    try {
        const {
            customerId,
            roomId,
            checkInDate,
            checkOutDate,
            numberOfGuests
        } = req.body || {};

        if (!customerId || !roomId || !checkInDate || !checkOutDate || numberOfGuests === undefined) {
            return res.status(400).json({
                success: false,
                message: "Customer, room, check-in date, check-out date and number of guests are required"
            });
        }

        if (!mongoose.isValidObjectId(customerId) || !mongoose.isValidObjectId(roomId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID or room ID"
            });
        }

        const start = new Date(checkInDate);
        const end = new Date(checkOutDate);

        if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid check-in and check-out dates"
            });
        }

        if (end <= start) {
            return res.status(400).json({
                success: false,
                message: "Check-out date must be after check-in date"
            });
        }

        if (!Number.isInteger(Number(numberOfGuests)) || Number(numberOfGuests) < 1) {
            return res.status(400).json({
                success: false,
                message: "Number of guests must be a positive whole number"
            });
        }

        const customer = await Customer.findById(customerId);
        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        const room = await Room.findById(roomId);
        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        if (room.status !== "available") {
            return res.status(400).json({
                success: false,
                message: "This room is currently under maintenance"
            });
        }

        if (Number(numberOfGuests) > room.capacity) {
            return res.status(400).json({
                success: false,
                message: `This room can accommodate at most ${room.capacity} guests`
            });
        }

        const overlappingBooking = await Booking.findOne({
            roomId,
            bookingStatus: "confirmed",
            checkInDate: { $lt: end },
            checkOutDate: { $gt: start }
        });

        if (overlappingBooking) {
            return res.status(409).json({
                success: false,
                message: "This room is already booked for the selected dates"
            });
        }

        const nights = Math.ceil((end.getTime() - start.getTime()) / 86400000);
        const totalAmount = nights * room.pricePerNight;

        const booking = await Booking.create({
            customerId,
            roomId,
            checkInDate: start,
            checkOutDate: end,
            numberOfGuests: Number(numberOfGuests),
            totalAmount,
            bookingStatus: "confirmed"
        });

        const result = await populateBooking(Booking.findById(booking._id));

        res.status(201).json({
            success: true,
            message: "Room booking created successfully",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const getAllBookings = async (req, res, next) => {
    try {
        const page = req.query.page === undefined ? 1 : Number(req.query.page);
        const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

        if (!Number.isInteger(page) || !Number.isInteger(limit) ||
            page < 1 || limit < 1 || limit > 100) {
            return res.status(400).json({
                success: false,
                message: "Page must be positive and limit must be between 1 and 100"
            });
        }

        const bookings = await populateBooking(
            Booking.find().sort({ bookingDate: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
        );

        const total = await Booking.countDocuments();

        res.status(200).json({
            success: true,
            count: bookings.length,
            totalBookings: total,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            data: bookings
        });
    } catch (error) {
        next(error);
    }
};

const getBookingById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const booking = await populateBooking(Booking.findById(req.params.id));

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        res.status(200).json({ success: true, data: booking });
    } catch (error) {
        next(error);
    }
};

const getBookingsByCustomer = async (req, res, next) => {
    try {
        const customerID = req.params.customerID;

        if (!mongoose.isValidObjectId(customerID)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        const customer = await Customer.findById(customerID);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        const bookings = await populateBooking(
            Booking.find({ customerId: customerID }).sort({ bookingDate: -1 })
        );

        res.status(200).json({
            success: true,
            count: bookings.length,
            data: bookings
        });
    } catch (error) {
        next(error);
    }
};

const cancelBooking = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        if (booking.bookingStatus === "cancelled") {
            return res.status(400).json({
                success: false,
                message: "Booking is already cancelled"
            });
        }

        booking.bookingStatus = "cancelled";
        await booking.save();

        const result = await populateBooking(Booking.findById(booking._id));

        res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createBooking,
    getAllBookings,
    getBookingById,
    getBookingsByCustomer,
    cancelBooking
};
