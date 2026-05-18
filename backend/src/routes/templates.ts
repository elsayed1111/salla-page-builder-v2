import { Router, Request, Response } from "express";
import prisma from "../lib/prisma";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { category } = req.query;

    const where: any = { isActive: true };
    if (category) {
      where.category = category as string;
    }

    const templates = await prisma.template.findMany({
      where,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        thumbnailUrl: true,
        category: true,
        isBuiltIn: true,
        htmlContent: true,
        cssContent: true,
        jsContent: true,
        createdAt: true,
      },
    });

    const categories = await prisma.template.findMany({
      where: { isActive: true },
      select: { category: true },
      distinct: ["category"],
    });

    res.json({
      templates,
      categories: categories.map((c) => c.category).filter(Boolean),
    });
  } catch (error: any) {
    console.error("List templates error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

export default router;
