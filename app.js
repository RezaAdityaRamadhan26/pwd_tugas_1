import express from "express";
import taskRouter from "./routes/taskRoutes.js";
import userRouter from "./routes/userRoutes.js";
const app = express();
const port = 3000;

app.use(express.json())

app.use("/api/tasks", taskRouter);
app.use("/api/users", userRouter);

app.listen(port, () => {
  console.log(`example app is listening on port ${port}`);
});
