const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const FILE_PATH = "./tasks.json";

// Read tasks from JSON file
function readTasks() {
    if (!fs.existsSync(FILE_PATH)) {
        fs.writeFileSync(FILE_PATH, JSON.stringify([]));
    }

    const data = fs.readFileSync(FILE_PATH, "utf8");
    return JSON.parse(data);
}

// Save tasks to JSON file
function saveTasks(tasks) {
    fs.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2));
}

// Home Route
app.get("/", (req, res) => {
    res.json({
        message: "Task Manager API Running Successfully"
    });
});

// GET All Tasks
app.get("/tasks", (req, res) => {

    const tasks = readTasks();

    res.json(tasks);

});

// ADD Task
app.post("/tasks", (req, res) => {

    const { name } = req.body;

    if (!name || name.trim() === "") {
        return res.status(400).json({
            message: "Task name is required"
        });
    }

    const tasks = readTasks();

    const newTask = {
        id: Date.now(),
        name: name.trim()
    };

    tasks.push(newTask);

    saveTasks(tasks);

    res.status(201).json({
        message: "Task Added Successfully",
        task: newTask
    });

});

// UPDATE Task
app.put("/tasks/:id", (req, res) => {

    const id = Number(req.params.id);
    const { name } = req.body;

    const tasks = readTasks();

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    task.name = name;

    saveTasks(tasks);

    res.json({
        message: "Task Updated Successfully",
        task
    });

});

// DELETE Task
app.delete("/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    let tasks = readTasks();

    tasks = tasks.filter(task => task.id !== id);

    saveTasks(tasks);

    res.json({
        message: "Task Deleted Successfully"
    });

});

// Start Server
app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});