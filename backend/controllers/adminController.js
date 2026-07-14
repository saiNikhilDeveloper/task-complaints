const Complaint = require("../models/complaint"); // fixed: lowercase filename
const User = require("../models/User");
const bcrypt = require("bcrypt");

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.assignManager = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({ message: "Task not found" });
        }

        complaint.manager = req.body.managerId;
        await complaint.save();

        res.json({ message: "Manager Assigned" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Endpoints required by frontend adminApi
exports.getEmployees = async (req, res) => {
    try {
        const employees = await User.find({ role: "employee" });
        res.json(employees);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getManagers = async (req, res) => {
    try {
        const managers = await User.find({ role: "manager" });
        res.json(managers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find()
            .populate("employee", "name email")
            .populate("manager", "name email");
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.addManager = async (req, res) => {
    try {
        const { name, email, mobile, gender, dob, password } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const manager = await User.create({
            name,
            email,
            mobile,
            gender,
            dob,
            password: hashedPassword,
            role: "manager"
        });

        res.status(201).json({
            success: true,
            message: "Manager Added Successfully",
            user: manager
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.addEmployee = async (req, res) => {
    try {
        const { name, email, mobile, gender, dob, password } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const employee = await User.create({
            name,
            email,
            mobile,
            gender,
            dob,
            password: hashedPassword,
            role: "employee"
        });

        res.status(201).json({
            success: true,
            message: "Employee Added Successfully",
            user: employee
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};