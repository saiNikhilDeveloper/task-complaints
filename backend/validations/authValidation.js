// authValidation.js — proper Express middleware exports
// Previously this file contained bare, non-exported code that could not be required.

exports.validateRegister = (req, res, next) => {
    const { name, email, mobile, gender, dob, password } = req.body;

    if (!name || !email || !mobile || !gender || !dob || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required",
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email format",
        });
    }

    if (!/^[0-9]{10}$/.test(mobile)) {
        return res.status(400).json({
            success: false,
            message: "Invalid mobile number",
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must be at least 8 characters",
        });
    }

    next();
};

exports.validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and Password are required",
        });
    }

    next();
};