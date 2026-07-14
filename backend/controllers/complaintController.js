const Task = require("../models/complaint");

// Employee submits a task request
exports.raiseComplaint = async (req, res) => {
    try {
        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority || "Medium",
            dueDate: req.body.dueDate || null,
            employee: req.user.id
        });

        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Employee fetches their own tasks
exports.getMyComplaints = async (req, res) => {
    try {
        const tasks = await Task.find({
            employee: req.user.id
        }).populate("manager", "name email");

        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Employee updates their task progress
exports.updateProgress = async (req, res) => {
    try {
        const task = await Task.findOne({ _id: req.params.id, employee: req.user.id });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (req.body.progress !== undefined) {
            task.progress = req.body.progress;
        }
        if (req.body.status) {
            task.status = req.body.status;
        }

        await task.save();
        res.json({ message: "Task progress updated", task });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};