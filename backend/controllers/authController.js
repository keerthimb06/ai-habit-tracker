import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Generate JWT token
const signToken = (id) =>
    jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "30d",
    });

// Register user
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required",
            });
        }

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid input format",
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters",
            });
        }

        const exists = await User.findOne({
            email: email.trim().toLowerCase(),
        });

        if (exists) {
            return res.status(400).json({
                message: "Email already registered",
            });
        }

        const user = await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
            avatar: name.trim().charAt(0).toUpperCase(),
        });

        const token = signToken(user._id);

        res.status(201).json({ user, token });

    } catch (err) {
        console.error(err);

        if (err.code === 11000) {
            return res.status(400).json({
                message: "Email already registered",
            });
        }

        res.status(500).json({
            message: "Server error",
        });
    }
};

// Login user
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password required",
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase(),
        });

        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }

        const token = signToken(user._id);

        res.json({ user, token });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};

// Get current authenticated user
export const me = async (req, res) => {
    res.json({ user: req.user });
};

// Update user profile
export const updateProfile = async (req, res) => {
    try {
        const { name, morningMotivation } = req.body;

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    message: "Name must be a valid non-empty string",
                });
            }

            user.name = name.trim();
            user.avatar = name.trim().charAt(0).toUpperCase();
        }

        if (morningMotivation !== undefined) {
            if (typeof morningMotivation !== "boolean") {
                return res.status(400).json({
                    message: "Morning motivation must be a boolean",
                });
            }

            user.morningMotivation = morningMotivation;
        }

        await user.save();

        res.json({ user });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};