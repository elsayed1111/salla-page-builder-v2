import { Router, Request, Response } from "express";
import prisma from "../lib/prisma";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.post("/track", async (req: Request, res: Response) => {
  try {
    const { pageId, eventType, userAgent, sessionId, value } = req.body;

    if (!pageId || !eventType) {
      res.status(400).json({ error: "pageId and eventType are required", code: "VALIDATION_ERROR" });
      return;
    }

    const ipAddress = req.ip || req.socket.remoteAddress || undefined;

    await prisma.pageAnalytics.create({
      data: {
        pageId,
        eventType,
        userAgent: userAgent || req.headers["user-agent"] || undefined,
        ipAddress,
        sessionId,
        value,
      },
    });

    res.json({ success: true });
  } catch (error: any) {
    console.error("Track event error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

router.post("/heatmap", async (req: Request, res: Response) => {
  try {
    const { pageId, eventType, sessionId, xCoordinate, yCoordinate, elementId, scrollDepth } = req.body;

    if (!pageId || !eventType) {
      res.status(400).json({ error: "pageId and eventType are required", code: "VALIDATION_ERROR" });
      return;
    }

    await prisma.heatmapData.create({
      data: {
        pageId,
        eventType,
        sessionId,
        xCoordinate,
        yCoordinate,
        elementId,
        scrollDepth,
      },
    });

    res.json({ success: true });
  } catch (error: any) {
    console.error("Track heatmap error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

router.get("/pages/:pageId", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { pageId } = req.params;

    const page = await prisma.landingPage.findFirst({
      where: { id: pageId, userId: req.user!.userId },
    });

    if (!page) {
      res.status(404).json({ error: "Page not found", code: "NOT_FOUND" });
      return;
    }

    const [totalViews, clicks, conversions, dailyStats] = await Promise.all([
      prisma.pageAnalytics.count({
        where: { pageId, eventType: "pageview" },
      }),
      prisma.pageAnalytics.count({
        where: { pageId, eventType: "click" },
      }),
      prisma.pageAnalytics.count({
        where: { pageId, eventType: "conversion" },
      }),
      prisma.pageAnalytics.groupBy({
        by: ["eventType"],
        where: {
          pageId,
          timestamp: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
        },
        _count: { id: true },
      }),
    ]);

    res.json({
      pageId,
      totalViews,
      clicks,
      conversions,
      dailyStats: dailyStats.map((stat) => ({
        eventType: stat.eventType,
        count: stat._count.id,
      })),
    });
  } catch (error: any) {
    console.error("Get analytics error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

router.get("/heatmap/:pageId", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { pageId } = req.params;

    const page = await prisma.landingPage.findFirst({
      where: { id: pageId, userId: req.user!.userId },
    });

    if (!page) {
      res.status(404).json({ error: "Page not found", code: "NOT_FOUND" });
      return;
    }

    const heatmapData = await prisma.heatmapData.findMany({
      where: {
        pageId,
        timestamp: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
      orderBy: { timestamp: "desc" },
      take: 10000,
    });

    res.json({
      pageId,
      totalPoints: heatmapData.length,
      data: heatmapData,
    });
  } catch (error: any) {
    console.error("Get heatmap error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

export default router;
