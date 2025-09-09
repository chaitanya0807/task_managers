const express = require("express");
const bodyParser = require("body-parser");
const tasksRoutes = require("./routes/tasks");

const app = express();
app.use(bodyParser.json());

// Routes
app.use("/tasks", tasksRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
