import express from "express";
import cors from "cors";
import { AppDataSource } from "./config/database.js";
import todoRoutes from "./routes/todo.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();
const PORT = parseInt(process.env.PORT || "3002");

app.use(cors());
app.use(express.json());

app.use("/api/v1", todoRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "todo-service" });
});

app.use(errorHandler);

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected");
    app.listen(PORT, () => {
      console.log(`Todo service running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });
