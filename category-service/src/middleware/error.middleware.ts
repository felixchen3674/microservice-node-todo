import { Request, Response, NextFunction } from "express";

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction): void {
  const status = err.status || 500;
  const message = err.message || "Internal server error";

  if (status === 500) {
    console.error("Internal error:", err);
  }

  res.status(status).json({
    error: status === 500 ? "Internal server error" : message,
    message,
  });
}
