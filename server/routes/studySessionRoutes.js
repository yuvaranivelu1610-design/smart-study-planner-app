const express = require("express");
const router = express.Router();

const StudySession = require("../models/StudySession");
const authMiddleware = require("../middleware/authMiddleware");

// Get all study sessions of logged-in user
router.get("/", authMiddleware, async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.user
        }).sort({ studyDate: 1 });

        res.status(200).json({
            count: sessions.length,
            data: sessions
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// Create a new study session
router.post("/", authMiddleware, async (req, res) => {
    try {
        const {
            subject,
            topic,
            studyDate,
            duration,
            reminderTime
        } = req.body;

        const newSession = new StudySession({
            subject,
            topic,
            studyDate,
            duration,
            reminderTime,
            user: req.user
        });

        await newSession.save();

        res.status(201).json({
            message: "Study session created successfully",
            data: newSession
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// Get daily study progress
router.get("/progress/daily", authMiddleware, async (req, res) => {
    try {
        const today = new Date();

        const startOfDay = new Date(today);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(today);
        endOfDay.setHours(23, 59, 59, 999);

        const sessions = await StudySession.find({
            user: req.user,
            studyDate: {
                $gte: startOfDay,
                $lte: endOfDay
            }
        });

        const totalSessions = sessions.length;

        const completedSessions = sessions.filter(
            session => session.status === "Completed"
        ).length;

        const pendingSessions = sessions.filter(
            session => session.status === "Pending"
        ).length;

        const totalDuration = sessions.reduce(
            (total, session) => total + session.duration,
            0
        );

        res.status(200).json({
            message: "Daily progress fetched successfully",
            totalSessions,
            completedSessions,
            pendingSessions,
            totalDuration
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// Get Due Now and Overdue reminders
router.get("/reminders", authMiddleware, async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.user,
            status: "Pending"
        });

        const now = new Date();

        const today = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, "0"),
            String(now.getDate()).padStart(2, "0")
        ].join("-");

        const currentTime =
            String(now.getHours()).padStart(2, "0") + ":" +
            String(now.getMinutes()).padStart(2, "0");

        const dueNow = [];
        const overdue = [];

        sessions.forEach(session => {
            const studyDate = session.studyDate
                .toISOString()
                .split("T")[0];

            if (studyDate < today) {
                overdue.push(session);
            } else if (
                studyDate === today &&
                session.reminderTime <= currentTime
            ) {
                dueNow.push(session);
            }
        });

        res.status(200).json({
            message: "Reminders fetched successfully",
            dueNow,
            overdue
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// Update a study session
router.patch("/:id", authMiddleware, async (req, res) => {
    try {
        const updatedSession = await StudySession.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedSession) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session updated successfully",
            data: updatedSession
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
// Delete a study session
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const deletedSession = await StudySession.findOneAndDelete({
            _id: req.params.id,
            user: req.user
        });

        if (!deletedSession) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session deleted successfully",
            data: deletedSession
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;