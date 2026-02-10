import { Repository } from "typeorm";
import { AppDataSource } from "../config/database.js";
import { Category } from "../entities/category.entity.js";

export class CategoryRepository {
  private repo: Repository<Category>;

  constructor() {
    this.repo = AppDataSource.getRepository(Category);
  }

  async findById(id: number): Promise<Category | null> {
    return this.repo.findOneBy({ id });
  }

  async findByUserId(userId: number): Promise<Category[]> {
    return this.repo.find({ where: { userId }, order: { createdAt: "DESC" } });
  }

  async save(category: Partial<Category>): Promise<Category> {
    const entity = this.repo.create(category);
    return this.repo.save(entity);
  }

  async update(id: number, data: Partial<Category>): Promise<Category | null> {
    await this.repo.update(id, data);
    return this.findById(id);
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.repo.delete(id);
    return (result.affected ?? 0) > 0;
  }
}

export const categoryRepository = new CategoryRepository();
