import { Repository } from "typeorm";
import { AppDataSource } from "../config/database.js";
import { Todo } from "../entities/todo.entity.js";

export class TodoRepository {
  private repo: Repository<Todo>;

  constructor() {
    this.repo = AppDataSource.getRepository(Todo);
  }

  async findById(id: number): Promise<Todo | null> {
    return this.repo.findOneBy({ id });
  }

  async findByUserId(userId: number): Promise<Todo[]> {
    return this.repo.find({ where: { userId }, order: { createdAt: "DESC" } });
  }

  async findAll(): Promise<Todo[]> {
    return this.repo.find({ order: { createdAt: "DESC" } });
  }

  async save(todo: Partial<Todo>): Promise<Todo> {
    const entity = this.repo.create(todo);
    return this.repo.save(entity);
  }

  async update(id: number, data: Partial<Todo>): Promise<Todo | null> {
    await this.repo.update(id, data);
    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.repo.delete(id);
    return (result.affected ?? 0) > 0;
  }
}

export const todoRepository = new TodoRepository();
