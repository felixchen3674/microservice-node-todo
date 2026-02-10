import { CategoryRepository } from "../repositories/category.repository.js";

export class CategoryService {
  constructor(private repo: CategoryRepository) {}

  async create(data: { name: string; description?: string; userId: number }) {
    return this.repo.save(data);
  }

  async findAllByUser(userId: number) {
    return this.repo.findByUserId(userId);
  }

  async findById(id: number, userId: number) {
    const category = await this.repo.findById(id);
    if (!category) {
      const error = new Error(`Category with id ${id} does not exist`) as any;
      error.status = 404;
      throw error;
    }
    if (category.userId !== userId) {
      const error = new Error("Forbidden") as any;
      error.status = 403;
      throw error;
    }
    return category;
  }

  async update(id: number, userId: number, data: { name?: string; description?: string | null }) {
    const category = await this.findById(id, userId);
    const updated = await this.repo.update(category.id, data);
    return updated;
  }

  async delete(id: number, userId: number) {
    await this.findById(id, userId);
    return this.repo.delete(id);
  }
}
