import express from "express";
import tasksRouter from "./routes/tasks.js";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "healthy", uptime: process.uptime() });
});

app.use("/", tasksRouter);

app.listen(port, () => console.log(`Server running on port ${port}`));

export default app;
