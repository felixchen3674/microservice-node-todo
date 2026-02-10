import express from "express";
import cors from "cors";
import { AppDataSource } from "./config/database.js";
import categoryRoutes from "./routes/category.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();
const PORT = parseInt(process.env.PORT || "3003");

app.use(cors());
app.use(express.json());

app.use("/api/v1", categoryRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "category-service" });
});

app.use(errorHandler);

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected");
    app.listen(PORT, () => {
      console.log(`Category service running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
    process.exit(1);
  });
