import { Router } from "express";
import { todoRepository } from "../repositories/todo.repository.js";
import { TodoService } from "../services/todo.service.js";
import { TodoController } from "../controllers/todo.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createTodoSchema, updateTodoSchema } from "../validation/todo.schema.js";

const todoService = new TodoService(todoRepository);
const todoController = new TodoController(todoService);

const router = Router();

router.post("/todos", authMiddleware, validate(createTodoSchema), todoController.create);
router.get("/todos", authMiddleware, todoController.findAll);
router.get("/todos/:id", authMiddleware, todoController.findById);
router.put("/todos/:id", authMiddleware, validate(updateTodoSchema), todoController.update);
router.delete("/todos/:id", authMiddleware, todoController.delete);

// Admin route - get all todos across all users
router.get("/admin/todos", authMiddleware, todoController.findAllAdmin);

export default router;
