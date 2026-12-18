const mongoose = require("mongoose");
const Customer = require("../models/Customer");

const allowedFields = [
    "customerName",
    "email",
    "phone",
    "address",
    "idProofType"
];

const getAllowedFields = (body) => {
    const data = {};

    for (const field of allowedFields) {
        if (body[field] !== undefined) {
            data[field] = body[field];
        }
    }

    return data;
};

// POST /api/customers - Register a customer
const createCustomer = async (req, res, next) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                success: false,
                message: "Please provide customer details"
            });
        }

        const customer = await Customer.create(getAllowedFields(req.body));

        res.status(201).json({
            success: true,
            message: "Customer registered successfully",
            data: customer
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A customer with this email already exists"
            });
        }

        next(error);
    }
};

// GET /api/customers - Retrieve all customers
const getAllCustomers = async (req, res, next) => {
    try {
        const page = req.query.page === undefined ? 1 : Number(req.query.page);
        const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

        if (
            !Number.isInteger(page) ||
            !Number.isInteger(limit) ||
            page < 1 ||
            limit < 1 ||
            limit > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Page must be positive and limit must be between 1 and 100"
            });
        }

        const customers = await Customer.find()
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await Customer.countDocuments();

        res.status(200).json({
            success: true,
            count: customers.length,
            totalCustomers: total,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            data: customers
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/customers/:id - Retrieve customer by ID
const getCustomerById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        const customer = await Customer.findById(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            data: customer
        });
    } catch (error) {
        next(error);
    }
};

// PUT /api/customers/:id - Update customer details
const updateCustomer = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({
                success: false,
                message: "Please provide customer details to update"
            });
        }

        const updateData = getAllowedFields(req.body);

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid customer fields provided for update"
            });
        }

        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer updated successfully",
            data: customer
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A customer with this email already exists"
            });
        }

        next(error);
    }
};

// DELETE /api/customers/:id - Delete customer
const deleteCustomer = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
};
