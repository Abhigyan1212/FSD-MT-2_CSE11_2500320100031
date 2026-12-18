const mongoose = require("mongoose");
const Room = require("../models/Room");

// 1. Create a new room
const createRoom = async (req, res, next) => {
    try {
        const room = await Room.create(req.body);

        res.status(201).json({
            success: true,
            message: "Room created successfully",
            data: room
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Room number already exists"
            });
        }

        next(error);
    }
};

// 2. Get all rooms with filtering and pagination
const getAllRooms = async (req, res, next) => {
    try {
        const page = req.query.page === undefined ? 1 : Number(req.query.page);
        const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

        if (!Number.isInteger(page) || page < 1 ||
            !Number.isInteger(limit) || limit < 1 || limit > 100) {
            return res.status(400).json({
                success: false,
                message: "Page must be positive and limit must be between 1 and 100"
            });
        }

        const filter = {};

        if (req.query.roomType) {
            filter.roomType = req.query.roomType.toLowerCase();
        }

        if (req.query.status) {
            filter.status = req.query.status.toLowerCase();
        }

        const rooms = await Room.find(filter)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await Room.countDocuments(filter);

        res.status(200).json({
            success: true,
            count: rooms.length,
            totalRooms: total,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            data: rooms
        });
    } catch (error) {
        next(error);
    }
};

// 3. Get a single room by ID
const getRoomById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid room ID"
            });
        }

        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            data: room
        });
    } catch (error) {
        next(error);
    }
};

// 4. Update a room by ID
const updateRoom = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid room ID"
            });
        }

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one field to update"
            });
        }

        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Room updated successfully",
            data: room
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Room number already exists"
            });
        }

        next(error);
    }
};

// 5. Delete a room by ID
const deleteRoom = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid room ID"
            });
        }

        const room = await Room.findByIdAndDelete(req.params.id);

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Room deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom
};
