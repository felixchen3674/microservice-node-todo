import { Response, NextFunction } from "express";
import { CategoryService } from "../services/category.service.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

export class CategoryController {
  constructor(private service: CategoryService) {}

  create = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const category = await this.service.create({ ...req.body, userId: req.user!.userId });
      res.status(201).json(category);
    } catch (err) {
      next(err);
    }
  };

  findAll = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const categories = await this.service.findAllByUser(req.user!.userId);
      res.status(200).json(categories);
    } catch (err) {
      next(err);
    }
  };

  findById = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const category = await this.service.findById(parseInt(req.params.id), req.user!.userId);
      res.status(200).json(category);
    } catch (err) {
      next(err);
    }
  };

  update = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const category = await this.service.update(parseInt(req.params.id), req.user!.userId, req.body);
      res.status(200).json(category);
    } catch (err) {
      next(err);
    }
  };

  delete = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.service.delete(parseInt(req.params.id), req.user!.userId);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}
