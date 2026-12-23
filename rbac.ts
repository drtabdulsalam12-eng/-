import type { Request, Response, NextFunction } from "express";

export type AppRole =
  | "reader"
  | "author"
  | "publisher_owner"
  | "publisher_employee"
  | "platform_admin"
  | "platform_owner";

export interface AuthenticatedRequest extends Request {
  user?: {
    sub: string;
    role: AppRole;
    publisherId?: string;
    permissions?: string[];
  };
}

export function requireRoles(...allowed: AppRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: "UNAUTHORIZED" });
    if (!allowed.includes(req.user.role)) return res.status(403).json({ error: "FORBIDDEN_ROLE" });
    return next();
  };
}

export function requireEmployeePermission(permission: string) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: "UNAUTHORIZED" });
    if (req.user.role === "publisher_owner") return next();
    if (req.user.role !== "publisher_employee" || !req.user.permissions?.includes(permission)) {
      return res.status(403).json({ error: "FORBIDDEN_PERMISSION" });
    }
    return next();
  };
}
