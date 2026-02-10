import { Response, NextFunction } from "express";
import { UserService } from "../services/user.service.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

export class UserController {
  constructor(private service: UserService) {}

  register = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.service.register(req.body);
      res.status(201).json(user);
    } catch (err) {
      next(err);
    }
  };

  login = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.service.login(req.body.email, req.body.password);
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  };

  getProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.service.getProfile(req.user!.userId);
      res.status(200).json(user);
    } catch (err) {
      next(err);
    }
  };

  updateProfile = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.service.updateProfile(req.user!.userId, req.body);
      res.status(200).json(user);
    } catch (err) {
      next(err);
    }
  };

  getAllUsers = async (_req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const users = await this.service.getAllUsers();
      res.status(200).json(users);
    } catch (err) {
      next(err);
    }
  };
}
