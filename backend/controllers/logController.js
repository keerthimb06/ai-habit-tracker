import HabitLog from "../models/HabitLog.js";
import Habit from "../models/Habit.js";

import {
    todayKey,
    last90Days,
    lastNDays,
    calcStreak,
    toDateKey,
} from "../utils/dateHelpers.js";


// Validate date format
const isValidDateKey = (value) => {
    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return false;
    }

    const date = new Date(value);

    return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
    );
};


// Mark habit as completed
export const markComplete = async (req, res) => {
    try {
        const { habitId, date } = req.body;

        const completedDate = date || todayKey();

        if (!habitId || !isValidDateKey(completedDate)) {
            return res.status(400).json({
                message: "Valid habit ID and date are required",
            });
        }

        const habit = await Habit.findOne({
            _id: habitId,
            userId: req.user._id,
        });

        if (!habit) {
            return res.status(404).json({
                message: "Habit not found",
            });
        }

        const log = await HabitLog.findOneAndUpdate(
            {
                userId: req.user._id,
                habitId,
                completedDate,
            },
            {
                $setOnInsert: {
                    userId: req.user._id,
                    habitId,
                    completedDate,
                },
            },
            {
                upsert: true,
                returnDocument: "after",
                runValidators: true,
            }
        );

        res.status(201).json(log);

    } catch (err) {
        console.error(err);

        if (err.name === "CastError") {
            return res.status(400).json({
                message: "Invalid habit ID",
            });
        }

        res.status(500).json({
            message: "Server error",
        });
    }
};


// Unmark completed habit
export const unmarkComplete = async (req, res) => {
    try {
        const { habitId, date } = req.body;

        const completedDate = date || todayKey();

        if (!habitId || !isValidDateKey(completedDate)) {
            return res.status(400).json({
                message: "Valid habit ID and date are required",
            });
        }

        await HabitLog.findOneAndDelete({
            userId: req.user._id,
            habitId,
            completedDate,
        });

        res.json({
            message: "Unmarked",
        });

    } catch (err) {
        console.error(err);

        if (err.name === "CastError") {
            return res.status(400).json({
                message: "Invalid habit ID",
            });
        }

        res.status(500).json({
            message: "Server error",
        });
    }
};


// Get today's completed habits
export const getToday = async (req, res) => {
    try {
        const logs = await HabitLog.find({
            userId: req.user._id,
            completedDate: todayKey(),
        });

        res.json(logs);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};


// Get habit logs within a date range
export const getRange = async (req, res) => {
    try {
        const { start, end } = req.query;

        if (
            !isValidDateKey(start) ||
            !isValidDateKey(end) ||
            start > end
        ) {
            return res.status(400).json({
                message: "Invalid start or end date",
            });
        }

        const logs = await HabitLog.find({
            userId: req.user._id,
            completedDate: {
                $gte: start,
                $lte: end,
            },
        });

        res.json(logs);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};


// Get heatmap data for the last 90 days
export const getHeatmap = async (req, res) => {
    try {
        const days = last90Days();

        const logs = await HabitLog.find({
            userId: req.user._id,
            completedDate: {
                $gte: days[0],
                $lte: days[days.length - 1],
            },
        });

        const counts = {};

        for (const log of logs) {
            counts[log.completedDate] =
                (counts[log.completedDate] || 0) + 1;
        }

        const heatmap = days.map((date) => ({
            date,
            count: counts[date] || 0,
        }));

        res.json(heatmap);

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};


// Get statistics for an individual habit
export const getHabitStats = async (req, res) => {
    try {
        const habit = await Habit.findOne({
            _id: req.params.habitId || req.params.id,
            userId: req.user._id,
        });

        if (!habit) {
            return res.status(404).json({
                message: "Habit not found",
            });
        }

        const logs = await HabitLog.find({
            userId: req.user._id,
            habitId: habit._id,
        }).sort({
            completedDate: -1,
        });

        const dateKeys = logs.map(
            (l) => l.completedDate
        );

        const { current, longest } = calcStreak(dateKeys);

        // Completion rate since the habit was created
        const createdKey = toDateKey(habit.createdAt);
        const today = todayKey();

        const start = new Date(createdKey);
        const end = new Date(today);

        const totalDays =
            Math.max(
                1,
                Math.round(
                    (end - start) / (1000 * 60 * 60 * 24)
                ) + 1
            );

        const logsSinceCreation = logs.filter(
            (l) =>
                l.completedDate >= createdKey &&
                l.completedDate <= today
        );

        const completionRate = Math.round(
            (logsSinceCreation.length / totalDays) * 100
        );

        // Monthly completion breakdown
        const monthly = {};

        for (const l of logs) {
            const m = l.completedDate.slice(0, 7);

            monthly[m] = (monthly[m] || 0) + 1;
        }

        res.json({
            habit,
            totalCompletions: logs.length,
            currentStreak: current,
            longestStreak: longest,
            completionRate,
            monthly,
        });

    } catch (err) {
        console.error(err);

        if (err.name === "CastError") {
            return res.status(400).json({
                message: "Invalid habit ID",
            });
        }

        res.status(500).json({
            message: "Server error",
        });
    }
};


// Get statistics for all active habits
export const getAllStats = async (req, res) => {
    try {
        const habits = await Habit.find({
            userId: req.user._id,
            isArchived: false,
        });

        const days = lastNDays(30);

        const logs = await HabitLog.find({
            userId: req.user._id,
            completedDate: {
                $gte: days[0],
                $lte: days[days.length - 1],
            },
        });

        const perHabit = habits.map((h) => {
            const hLogs = logs.filter(
                (l) => String(l.habitId) === String(h._id)
            );

            const keys = hLogs
                .map((l) => l.completedDate)
                .sort()
                .reverse();

            const { current, longest } = calcStreak(keys);

            return {
                habitId: h._id,
                name: h.name,
                icon: h.icon,
                color: h.color,
                category: h.category,
                completions30d: hLogs.length,
                currentStreak: current,
                longestStreak: longest,
            };
        });

        res.json({
            perHabit,
            days,
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};