import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma";

export interface JwtPayload {
  userId: string;
  sallaMerchantId: number;
  email: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload & { id: string };
    }
  }
}

const JWT_SECRET = process.env.JWT_SECRET || "salla-page-builder-secret-key-change-in-production";

export async function authMiddleware(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({ error: "No token provided", code: "UNAUTHORIZED" });
      return;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      res.status(401).json({ error: "Invalid token format", code: "UNAUTHORIZED" });
      return;
    }

    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      res.status(401).json({ error: "User not found", code: "UNAUTHORIZED" });
      return;
    }

    req.user = {
      userId: user.id,
      sallaMerchantId: Number(user.sallaMerchantId),
      email: user.email,
      id: user.id,
      accessToken: user.accessToken ?? undefined,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      res.status(401).json({ error: "Token expired", code: "TOKEN_EXPIRED" });
      return;
    }

    if (error instanceof jwt.JsonWebTokenError) {
      res.status(401).json({ error: "Invalid token", code: "INVALID_TOKEN" });
      return;
    }

    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
}

export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
      req.user = {
        userId: decoded.userId,
        sallaMerchantId: decoded.sallaMerchantId,
        email: decoded.email,
        id: decoded.userId,
      };
    } catch {
      // Token invalid, continue without auth
    }
  }

  next();
}
