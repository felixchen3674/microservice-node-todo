import { Router } from "express";
import { categoryRepository } from "../repositories/category.repository.js";
import { CategoryService } from "../services/category.service.js";
import { CategoryController } from "../controllers/category.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createCategorySchema, updateCategorySchema } from "../validation/category.schema.js";

const categoryService = new CategoryService(categoryRepository);
const categoryController = new CategoryController(categoryService);

const router = Router();

router.post("/categories", authMiddleware, validate(createCategorySchema), categoryController.create);
router.get("/categories", authMiddleware, categoryController.findAll);
router.get("/categories/:id", authMiddleware, categoryController.findById);
router.put("/categories/:id", authMiddleware, validate(updateCategorySchema), categoryController.update);
router.delete("/categories/:id", authMiddleware, categoryController.delete);

export default router;
