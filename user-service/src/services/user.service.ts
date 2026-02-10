import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRepository } from "../repositories/user.repository.js";

export class UserService {
  constructor(private repo: UserRepository) {}

  async register(data: { email: string; password: string; name: string }) {
    const existing = await this.repo.findByEmail(data.email);
    if (existing) {
      const error = new Error("Email already in use") as any;
      error.status = 409;
      throw error;
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await this.repo.save({
      email: data.email,
      password: hashedPassword,
      name: data.name,
    });

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async login(email: string, password: string) {
    const user = await this.repo.findByEmail(email);
    if (!user) {
      const error = new Error("Invalid email or password") as any;
      error.status = 401;
      throw error;
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      const error = new Error("Invalid email or password") as any;
      error.status = 401;
      throw error;
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET || "secret",
      { expiresIn: (process.env.JWT_EXPIRES_IN as any) || "24h" }
    );

    return { token, user: { id: user.id, email: user.email, name: user.name, role: user.role } };
  }

  async getProfile(userId: number) {
    const user = await this.repo.findById(userId);
    if (!user) {
      const error = new Error("User not found") as any;
      error.status = 404;
      throw error;
    }
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async updateProfile(userId: number, data: { name?: string; email?: string }) {
    if (data.email) {
      const existing = await this.repo.findByEmail(data.email);
      if (existing && existing.id !== userId) {
        const error = new Error("Email already in use") as any;
        error.status = 409;
        throw error;
      }
    }

    const user = await this.repo.update(userId, data);
    if (!user) {
      const error = new Error("User not found") as any;
      error.status = 404;
      throw error;
    }
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async getAllUsers() {
    const users = await this.repo.findAll();
    return users.map(({ password, ...rest }) => rest);
  }
}
