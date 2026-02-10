import { TodoRepository } from "../repositories/todo.repository.js";

export class TodoService {
  constructor(private repo: TodoRepository) {}

  async create(data: { title: string; description?: string; categoryId?: number; userId: number }) {
    return this.repo.save(data);
  }

  async findAllByUser(userId: number) {
    return this.repo.findByUserId(userId);
  }

  async findAll() {
    return this.repo.findAll();
  }

  async findById(id: number, userId: number) {
    const todo = await this.repo.findById(id);
    if (!todo) {
      const error = new Error(`Todo with id ${id} does not exist`) as any;
      error.status = 404;
      throw error;
    }
    if (todo.userId !== userId) {
      const error = new Error("Forbidden") as any;
      error.status = 403;
      throw error;
    }
    return todo;
  }

  async update(id: number, userId: number, data: { title?: string; description?: string; completed?: boolean; categoryId?: number | null }) {
    const todo = await this.findById(id, userId);
    const updated = await this.repo.update(todo.id, data);
    return updated;
  }

  async delete(id: number, userId: number) {
    await this.findById(id, userId);
    return this.repo.delete(id);
  }
}
