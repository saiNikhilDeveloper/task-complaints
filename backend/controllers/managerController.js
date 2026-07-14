const Task = require("../models/complaint");

// Manager gets all tasks assigned to them
exports.getComplaints = async (req, res) => {
    try {
        const tasks = await Task.find({
            manager: req.user.id
        }).populate("employee", "name email");

        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Manager creates a new task and assigns it to an employee
exports.createTask = async (req, res) => {
    try {
        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            employee: req.body.employeeId,
            manager: req.user.id,
            priority: req.body.priority || "Medium",
            dueDate: req.body.dueDate || null,
            status: "Pending",
            progress: 0
        });

        const populated = await task.populate("employee", "name email");
        res.status(201).json({ message: "Task created successfully", task: populated });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Manager updates task status, reply, priority, progress
exports.replyComplaint = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (req.body.reply !== undefined)    task.managerReply = req.body.reply;
        if (req.body.status !== undefined)   task.status      = req.body.status;
        if (req.body.priority !== undefined) task.priority    = req.body.priority;
        if (req.body.progress !== undefined) task.progress    = req.body.progress;
        if (req.body.dueDate !== undefined)  task.dueDate     = req.body.dueDate;

        await task.save();

        res.json({ message: "Task updated successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};