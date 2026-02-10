import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { createProxyMiddleware } from "http-proxy-middleware";
import jwt from "jsonwebtoken";

const app = express();
const PORT = parseInt(process.env.PORT || "3000");

const USER_SERVICE_URL = process.env.USER_SERVICE_URL || "http://localhost:3001";
const TODO_SERVICE_URL = process.env.TODO_SERVICE_URL || "http://localhost:3002";
const CATEGORY_SERVICE_URL = process.env.CATEGORY_SERVICE_URL || "http://localhost:3003";
const JWT_SECRET = process.env.JWT_SECRET || "secret";

app.use(cors());

// Auth middleware for protected routes
interface AuthRequest extends Request {
  user?: { userId: number; role: string };
}

function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized", message: "No token provided" });
    return;
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: number; role: string };
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized", message: "Invalid token" });
  }
}

function adminMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  if (!req.user || req.user.role !== "admin") {
    res.status(403).json({ error: "Forbidden", message: "Admin access required" });
    return;
  }
  next();
}

// Conditional auth: skip auth for /api/v1/auth/*, require it for everything else
function conditionalAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  if (req.path.startsWith("/api/v1/auth")) {
    return next();
  }
  authMiddleware(req, res, next);
}

// Conditional admin: require admin role for /api/v1/admin/*
function conditionalAdmin(req: AuthRequest, res: Response, next: NextFunction): void {
  if (req.path.startsWith("/api/v1/admin")) {
    return adminMiddleware(req, res, next);
  }
  next();
}

// Apply auth + admin checks before proxying
app.use(conditionalAuth);
app.use(conditionalAdmin);

// Proxy error handler
function onProxyError(err: Error, _req: Request, res: unknown): void {
  console.error("Proxy error:", err.message);
  (res as Response).status(502).json({
    error: "Bad Gateway",
    message: "Service unavailable",
  });
}

// ─── Proxy to User Service: /api/v1/auth/*, /api/v1/users/*, /api/v1/admin/users* ───
app.use(
  createProxyMiddleware({
    target: USER_SERVICE_URL,
    changeOrigin: true,
    pathFilter: (path: string) =>
      path.startsWith("/api/v1/auth") ||
      path.startsWith("/api/v1/users") ||
      path.startsWith("/api/v1/admin/users"),
    timeout: 10000,
    on: { error: onProxyError },
  })
);

// ─── Proxy to Todo Service: /api/v1/todos/*, /api/v1/admin/todos* ───
app.use(
  createProxyMiddleware({
    target: TODO_SERVICE_URL,
    changeOrigin: true,
    pathFilter: (path: string) =>
      path.startsWith("/api/v1/todos") ||
      path.startsWith("/api/v1/admin/todos"),
    timeout: 10000,
    on: { error: onProxyError },
  })
);

// ─── Proxy to Category Service: /api/v1/categories/* ───
app.use(
  createProxyMiddleware({
    target: CATEGORY_SERVICE_URL,
    changeOrigin: true,
    pathFilter: (path: string) => path.startsWith("/api/v1/categories"),
    timeout: 10000,
    on: { error: onProxyError },
  })
);

// ─── Gateway health ───
app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "api-gateway" });
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`  User Service:     ${USER_SERVICE_URL}`);
  console.log(`  Todo Service:     ${TODO_SERVICE_URL}`);
  console.log(`  Category Service: ${CATEGORY_SERVICE_URL}`);
});
