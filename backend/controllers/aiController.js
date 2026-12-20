import Habit, { HABIT_CATEGORIES } from "../models/Habit.js";
import HabitLog from "../models/HabitLog.js";
import AIInsight from "../models/AIInsight.js";

import {
    chatCompletion,
    SYSTEM_PROMPTS,
    parseJSON,
} from "../utils/aiService.js";

import {
    lastNDays,
    calcStreak,
    todayKey,
} from "../utils/dateHelpers.js";


// Build weekly habit context
const buildWeeklyContext = async (userId) => {
    const habits = await Habit.find({
        userId,
        isArchived: false,
    });

    const days = lastNDays(7);

    const logs = await HabitLog.find({
        userId,
        completedDate: {
            $gte: days[0],
            $lte: days[days.length - 1],
        },
    });

    const perHabit = habits.map((h) => {
        const completed = logs.filter(
            (l) => String(l.habitId) === String(h._id)
        ).length;

        return {
            name: h.name,
            category: h.category,
            frequency: h.frequency,
            completedDays: completed,
            targetDays: h.targetDays,
        };
    });

    return { days, perHabit };
};


// Generate weekly AI report
export const weeklyReport = async (req, res) => {
    try {
        const ctx = await buildWeeklyContext(req.user._id);

        if (!ctx.perHabit.length) {
            return res.json({
                content:
                    "You don't have any active habits yet. Create your first habit to start tracking and generate a weekly report.",
            });
        }

        const userMsg = `Here is the user's habit data for the past 7 days (${ctx.days[0]} to ${ctx.days[6]}):

${ctx.perHabit
    .map(
        (h) =>
            `- ${h.name} (${h.category}, ${h.frequency}): completed ${h.completedDays} of the past 7 days, target ${h.targetDays} days.`
    )
    .join("\n")}

Please write the personalized weekly report now.`;

        const { ok, content } = await chatCompletion({
            system: SYSTEM_PROMPTS.weekly,
            user: userMsg,
        });

        if (!ok) {
            return res.status(503).json({ content });
        }

        await AIInsight.create({
            userId: req.user._id,
            type: "weekly",
            content,
        });

        res.json({ content });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};


// Generate personalized habit suggestions
export const suggestHabits = async (req, res) => {
    try {
        const {
            goals,
            productiveTime,
            struggles,
        } = req.body;

        const userMsg = `User goals: ${goals || "not provided"}
Most productive time: ${productiveTime || "not provided"}
Past struggles: ${struggles || "not provided"}

Suggest suitable habits for this user.`;

        const { ok, content } = await chatCompletion({
            system: `${SYSTEM_PROMPTS.suggestion}

Return only valid JSON in the following structure:

{
    "suggestions": [
        {
            "name": "Habit name",
            "description": "Short description",
            "frequency": "daily",
            "category": "Learning",
            "icon": "📚",
            "reason": "Why this habit is useful"
        }
    ]
}

Allowed categories: ${HABIT_CATEGORIES.join(", ")}.
Frequency must be daily or weekly.
Return three to five suggestions.`,
            user: userMsg,
        });

        let suggestions = [];

        if (ok) {
            try {
                const parsed = parseJSON(content);

                if (Array.isArray(parsed?.suggestions)) {
                    suggestions = parsed.suggestions
                        .filter(
                            (s) =>
                                s &&
                                typeof s.name === "string" &&
                                s.name.trim() &&
                                typeof s.description === "string" &&
                                typeof s.reason === "string" &&
                                typeof s.icon === "string" &&
                                ["daily", "weekly"].includes(
                                    s.frequency
                                ) &&
                                HABIT_CATEGORIES.includes(s.category)
                        )
                        .slice(0, 5);
                }

            } catch {
                suggestions = [];
            }
        }

        let source = "ai";

        // Fallback suggestions if Gemini is unavailable
        if (!suggestions.length) {
            source = "fallback";

            suggestions = [
                {
                    name: "10-minute morning walk",
                    description:
                        "Start the day with light movement and fresh air.",
                    frequency: "daily",
                    category: "Fitness",
                    icon: "🚶",
                    reason:
                        "A simple way to build consistency early in the day.",
                },
                {
                    name: "Read 5 pages",
                    description:
                        "Short daily reading to build a learning routine.",
                    frequency: "daily",
                    category: "Learning",
                    icon: "📚",
                    reason:
                        "Small reading sessions build knowledge over time.",
                },
                {
                    name: "2 minutes of mindful breathing",
                    description:
                        "Pause and breathe to reset focus and reduce stress.",
                    frequency: "daily",
                    category: "Mindfulness",
                    icon: "🧘",
                    reason:
                        "A small habit that fits into a busy schedule.",
                },
            ];
        }

        await AIInsight.create({
            userId: req.user._id,
            type: "suggestion",
            content: JSON.stringify(suggestions),
            meta: {
                goals,
                productiveTime,
                struggles,
                source,
            },
        });

        res.json({
            suggestions,
            source,
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};


// Generate habit recovery plan
export const recoveryPlan = async (req, res) => {
    try {
        const { habitId } = req.body;

        if (!habitId) {
            return res.status(400).json({
                message: "Habit ID is required",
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

        const logs = await HabitLog.find({
            userId: req.user._id,
            habitId,
        }).sort({
            completedDate: -1,
        });

        const keys = logs.map(
            (l) => l.completedDate
        );

        const { current, longest } = calcStreak(keys);

        const userMsg = `Habit: ${habit.name} (${habit.category})
Description: ${habit.description || "none"}
Current streak: ${current} days
Longest streak: ${longest} days
Total completions: ${logs.length}

Create a personalized 3-day recovery plan for this habit.`;

        const { ok, content } = await chatCompletion({
            system: SYSTEM_PROMPTS.recovery,
            user: userMsg,
        });

        if (!ok) {
            return res.status(503).json({ content });
        }

        await AIInsight.create({
            userId: req.user._id,
            type: "recovery",
            content,
            meta: { habitId },
        });

        res.json({ content });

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


// AI chat and habit analysis
export const chatAnalysis = async (req, res) => {
    try {
        const { question } = req.body;

        if (
            typeof question !== "string" ||
            !question.trim()
        ) {
            return res.status(400).json({
                message: "Question is required",
            });
        }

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

        const context = habits
            .map((h) => {
                const hLogs = logs.filter(
                    (l) =>
                        String(l.habitId) === String(h._id)
                );

                const byDow = [0, 0, 0, 0, 0, 0, 0];

                for (const l of hLogs) {
                    const dow = new Date(
                        l.completedDate
                    ).getUTCDay();

                    byDow[dow] += 1;
                }

                return `${h.name} (${h.category}): ${
                    hLogs.length
                }/30 in last 30 days, by weekday [Sun, Mon, Tue, Wed, Thu, Fri, Sat]: ${JSON.stringify(
                    byDow
                )}`;
            })
            .join("\n");

        const userMsg = `User question: "${question.trim()}"

User data (last 30 days):
${context || "No active habit data available."}

Answer the user's question now.`;

        const { ok, content } = await chatCompletion({
            system: SYSTEM_PROMPTS.chat,
            user: userMsg,
        });

        if (!ok) {
            return res.status(503).json({ content });
        }

        await AIInsight.create({
            userId: req.user._id,
            type: "chat",
            content,
            meta: { question },
        });

        res.json({ content });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};


// Generate morning motivation
export const morningMotivation = async (req, res) => {
    try {
        const habits = await Habit.find({
            userId: req.user._id,
            isArchived: false,
        });

        if (!habits.length) {
            return res.json({
                content:
                    "Good morning! Add your first habit today and let's get the momentum started.",
            });
        }

        const days = lastNDays(30);

        const logs = await HabitLog.find({
            userId: req.user._id,
            completedDate: {
                $gte: days[0],
                $lte: days[days.length - 1],
            },
        });

        const ctx = habits
            .map((h) => {
                const hLogs = logs
                    .filter(
                        (l) =>
                            String(l.habitId) === String(h._id)
                    )
                    .map((l) => l.completedDate)
                    .sort()
                    .reverse();

                const { current } = calcStreak(hLogs);

                return `${h.name}: current streak within the last 30 days ${current}`;
            })
            .join("\n");

        const today = todayKey();

        const activeHabitIds = new Set(
            habits.map((h) => String(h._id))
        );

        const todayLogs = logs.filter(
            (l) =>
                l.completedDate === today &&
                activeHabitIds.has(String(l.habitId))
        );

        const done = todayLogs.length;
        const total = habits.length;

        const userMsg = `Today's habits and streaks:

${ctx}

Done today: ${done}/${total}.

Write the morning motivational message now.`;

        const { ok, content } = await chatCompletion({
            system: SYSTEM_PROMPTS.morning,
            user: userMsg,
            temperature: 0.8,
        });

        if (!ok) {
            return res.status(503).json({ content });
        }

        await AIInsight.create({
            userId: req.user._id,
            type: "morning",
            content,
        });

        res.json({ content });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            message: "Server error",
        });
    }
};