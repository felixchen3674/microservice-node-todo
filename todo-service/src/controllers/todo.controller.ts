import { Response, NextFunction } from "express";
import { TodoService } from "../services/todo.service.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

export class TodoController {
  constructor(private service: TodoService) {}

  create = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const todo = await this.service.create({ ...req.body, userId: req.user!.userId });
      res.status(201).json(todo);
    } catch (err) {
      next(err);
    }
  };

  findAll = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const todos = await this.service.findAllByUser(req.user!.userId);
      res.status(200).json(todos);
    } catch (err) {
      next(err);
    }
  };

  findById = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const todo = await this.service.findById(parseInt(req.params.id), req.user!.userId);
      res.status(200).json(todo);
    } catch (err) {
      next(err);
    }
  };

  update = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const todo = await this.service.update(parseInt(req.params.id), req.user!.userId, req.body);
      res.status(200).json(todo);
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

  findAllAdmin = async (_req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const todos = await this.service.findAll();
      res.status(200).json(todos);
    } catch (err) {
      next(err);
    }
  };
}
