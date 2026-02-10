import { Router } from "express";
import { userRepository } from "../repositories/user.repository.js";
import { UserService } from "../services/user.service.js";
import { UserController } from "../controllers/user.controller.js";
import { authMiddleware, adminMiddleware } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { registerSchema, loginSchema, updateProfileSchema } from "../validation/user.schema.js";

const userService = new UserService(userRepository);
const userController = new UserController(userService);

const router = Router();

// Auth routes
router.post("/auth/register", validate(registerSchema), userController.register);
router.post("/auth/login", validate(loginSchema), userController.login);

// Profile routes (private)
router.get("/users/profile", authMiddleware, userController.getProfile);
router.put("/users/profile", authMiddleware, validate(updateProfileSchema), userController.updateProfile);

// Admin routes
router.get("/admin/users", authMiddleware, adminMiddleware, userController.getAllUsers);

export default router;
