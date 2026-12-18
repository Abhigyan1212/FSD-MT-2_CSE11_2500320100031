const express = require("express");

const {
    createBooking,
    getAllBookings,
    getBookingById,
    getBookingsByCustomer,
    cancelBooking
} = require("../controllers/bookingController");

const router = express.Router();

router.post("/", createBooking);
router.get("/", getAllBookings);
router.get("/customer/:customerID", getBookingsByCustomer);
router.get("/:id", getBookingById);
router.put("/:id/cancel", cancelBooking);

module.exports = router;
