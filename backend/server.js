
const express = require("express");
const cors = require("cors");

const taskRoutes = require("./routes/TaskRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.use("/api/tasks", taskRoutes);
app.use(errorMiddleware);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
