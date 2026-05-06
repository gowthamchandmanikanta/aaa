const express = require("express");
const app = express();

app.use(express.json());

let tasks = [];

// Root
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// Create Task
app.post("/tasks", (req, res) => {
  const { title, priority } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = {
    id: Date.now(),
    title,
    priority: priority || "low",
    completed: false,
    createdAt: new Date()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Get Tasks (with filters)
app.get("/tasks", (req, res) => {
  const { priority, completed } = req.query;

  let result = tasks;

  if (priority) {
    result = result.filter(t => t.priority === priority);
  }

  if (completed !== undefined) {
    result = result.filter(t => t.completed === (completed === "true"));
  }

  res.json(result);
});

// Update Task
app.put("/tasks/:id", (req, res) => {
  const id = req.params.id;

  const task = tasks.find(t => t.id == id);

  if (!task) {
    return res.status(404).json({ error: "Task Not Found" });
  }

  if (req.body && req.body.title !== undefined) {
    task.title = req.body.title;
  }

  if (req.body && req.body.completed !== undefined) {
    task.completed = req.body.completed;
  }

  res.json(task);
});

app.get('/tasks/stats',(req,res) => {
    const stats = {high: 0, medium:0, low: 0};
    
    for(const t of tasks){
        stats[t.priority] = (stats[t.priority] || 0) + 1;
    }

    res.json(stats);
});
app.get("/tasks/recent",(req,res) =>{
    const recent = [...tasks].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0,3);

    res.json(recent);
});
app.get("/tasks/search",(req,res) =>{
    const { title } = req.query;
    if(!title) return res.json([]);

    const q = title.toLowerCase();
    const result = tasks.filter(t => t.title.toLowerCase().includes(q));

    res.json(result);
});
app.listen(3000, () => {
  console.log("Server started on port 3000");
});