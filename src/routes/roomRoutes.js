const express = require("express");

const {
    createRoom,
    getAllRooms,
    getRoomById,
    updateRoom,
    deleteRoom
} = require("../controllers/roomController");

const router = express.Router();

// POST /api/rooms - Create a room
router.post("/", createRoom);

// GET /api/rooms - Get all rooms
router.get("/", getAllRooms);

// GET /api/rooms/:id - Get room by ID
router.get("/:id", getRoomById);

// PUT /api/rooms/:id - Update room
router.put("/:id", updateRoom);

// DELETE /api/rooms/:id - Delete room
router.delete("/:id", deleteRoom);

module.exports = router;
