import Habit from "../models/Habit.js";
import HabitLog from "../models/HabitLog.js";

// Get all habits
export const getHabits = async (req, res) => {
    try {
        const { includeArchived } = req.query;

        const filter = {
            userId: req.user._id,
        };

        if (includeArchived !== "true") {
            filter.isArchived = false;
        }

        const habits = await Habit.find(filter).sort({
            order: 1,
            createdAt: 1,
        });

        res.json(habits);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};


// Create a new habit
export const createHabit = async (req, res) => {
    try {
        const {
            name,
            description,
            category,
            frequency,
            targetDays,
            color,
            icon,
        } = req.body;

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Habit name is required",
            });
        }

        const count = await Habit.countDocuments({
            userId: req.user._id,
        });

        const habit = await Habit.create({
            userId: req.user._id,
            name: name.trim(),
            description,
            category,
            frequency,
            targetDays,
            color,
            icon,
            order: count,
        });

        res.status(201).json(habit);

    } catch (err) {
        console.error(err);

        if (err.name === "ValidationError") {
            return res.status(400).json({
                message: err.message,
            });
        }

        res.status(500).json({ message: "Server error" });
    }
};


// Update an existing habit
export const updateHabit = async (req, res) => {
    try {
        const habit = await Habit.findOne({
            _id: req.params.id,
            userId: req.user._id,
        });

        if (!habit) {
            return res.status(404).json({
                message: "Habit not found",
            });
        }

        const fields = [
            "name",
            "description",
            "category",
            "frequency",
            "targetDays",
            "color",
            "icon",
            "order",
        ];

        for (const f of fields) {
            if (req.body[f] !== undefined) {
                habit[f] = req.body[f];
            }
        }

        await habit.save();

        res.json(habit);

    } catch (err) {
        console.error(err);

        if (
            err.name === "ValidationError" ||
            err.name === "CastError"
        ) {
            return res.status(400).json({
                message: "Invalid habit data or ID",
            });
        }

        res.status(500).json({ message: "Server error" });
    }
};


// Delete a habit and its completion logs
export const deleteHabit = async (req, res) => {
    try {
        const habit = await Habit.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id,
        });

        if (!habit) {
            return res.status(404).json({
                message: "Habit not found",
            });
        }

        await HabitLog.deleteMany({
            habitId: habit._id,
            userId: req.user._id,
        });

        res.json({
            message: "Habit deleted",
        });

    } catch (err) {
        console.error(err);

        if (err.name === "CastError") {
            return res.status(400).json({
                message: "Invalid habit ID",
            });
        }

        res.status(500).json({ message: "Server error" });
    }
};


// Archive or unarchive a habit
export const archiveHabit = async (req, res) => {
    try {
        const habit = await Habit.findOne({
            _id: req.params.id,
            userId: req.user._id,
        });

        if (!habit) {
            return res.status(404).json({
                message: "Habit not found",
            });
        }

        habit.isArchived = !habit.isArchived;

        await habit.save();

        res.json(habit);

    } catch (err) {
        console.error(err);

        if (err.name === "CastError") {
            return res.status(400).json({
                message: "Invalid habit ID",
            });
        }

        res.status(500).json({ message: "Server error" });
    }
};


// Reorder habits
export const reorderHabits = async (req, res) => {
    try {
        const { order } = req.body || {};

        // Reject invalid or empty arrays
        if (!Array.isArray(order) || order.length === 0) {
            return res.status(400).json({
                message: "order must be a non-empty array",
            });
        }

        // Validate MongoDB ObjectId format
        const validIds = order.every(
            (id) =>
                typeof id === "string" &&
                /^[a-fA-F0-9]{24}$/.test(id)
        );

        if (!validIds) {
            return res.status(400).json({
                message: "Invalid habit ID",
            });
        }

        const normalizedOrder = order.map((id) =>
            id.toLowerCase()
        );

        // Reject duplicate IDs
        if (
            new Set(normalizedOrder).size !==
            normalizedOrder.length
        ) {
            return res.status(400).json({
                message: "Duplicate habit IDs are not allowed",
            });
        }

        // Verify that all habits belong to the current user
        const habits = await Habit.find({
            _id: { $in: normalizedOrder },
            userId: req.user._id,
        }).select("_id");

        if (habits.length !== normalizedOrder.length) {
            return res.status(400).json({
                message:
                    "One or more habit IDs are invalid or inaccessible",
            });
        }

        // Update habit positions
        await Promise.all(
            normalizedOrder.map((id, idx) =>
                Habit.updateOne(
                    {
                        _id: id,
                        userId: req.user._id,
                    },
                    {
                        $set: { order: idx },
                    }
                )
            )
        );

        res.json({
            message: "Reordered",
        });

    } catch (err) {
        console.error(err);

        if (err.name === "CastError") {
            return res.status(400).json({
                message: "Invalid habit ID",
            });
        }

        res.status(500).json({ message: "Server error" });
    }
};