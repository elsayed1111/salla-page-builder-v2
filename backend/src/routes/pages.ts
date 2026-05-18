import { Router, Request, Response } from "express";
import prisma from "../lib/prisma";
import { authMiddleware } from "../middleware/auth";

const router = Router();

router.get("/", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { status, page = "1", limit = "20" } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where: any = { userId: req.user!.userId };
    if (status) {
      where.status = status as string;
    }

    const [pages, total] = await Promise.all([
      prisma.landingPage.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { updatedAt: "desc" },
        select: {
          id: true,
          name: true,
          slug: true,
          status: true,
          publishedUrl: true,
          views: true,
          updatedAt: true,
          createdAt: true,
        },
      }),
      prisma.landingPage.count({ where }),
    ]);

    res.json({
      pages,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error: any) {
    console.error("List pages error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

router.post("/", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { name, slug, templateId, description } = req.body;

    if (!name || !slug) {
      res.status(400).json({ error: "Name and slug are required", code: "VALIDATION_ERROR" });
      return;
    }

    const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    if (!slugRegex.test(slug)) {
      res.status(400).json({ error: "Slug must be lowercase alphanumeric with hyphens", code: "VALIDATION_ERROR" });
      return;
    }

    const existing = await prisma.landingPage.findUnique({
      where: { slug },
    });

    if (existing) {
      res.status(409).json({ error: "A page with this slug already exists", code: "SLUG_TAKEN" });
      return;
    }

    let htmlContent = "";
    let cssContent = "";
    let jsContent = "";

    if (templateId) {
      const template = await prisma.template.findUnique({
        where: { id: templateId },
      });
      if (template) {
        htmlContent = template.htmlContent;
        cssContent = template.cssContent || "";
        jsContent = template.jsContent || "";
      }
    }

    const page = await prisma.landingPage.create({
      data: {
        userId: req.user!.userId,
        name,
        slug,
        htmlContent,
        cssContent,
        jsContent,
        metadata: description ? { description } : {},
        status: "DRAFT",
      },
    });

    res.status(201).json({ page });
  } catch (error: any) {
    console.error("Create page error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

router.get("/render/:slug", async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const page = await prisma.landingPage.findUnique({
      where: { slug },
    });

    if (!page || page.status !== "PUBLISHED") {
      res.status(404).json({ error: "Page not found", code: "NOT_FOUND" });
      return;
    }

    await prisma.landingPage.update({
      where: { id: page.id },
      data: { views: { increment: 1 } },
    });

    const trackingScript = `
<script>
(function(){
  var pageId = "${page.id}";
  var apiUrl = "${process.env.API_URL || "http://localhost:3001/api/v1"}";

  function sendEvent(type, data) {
    fetch(apiUrl + "/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pageId: pageId, eventType: type, ...data })
    }).catch(function(){});
  }

  sendEvent("pageview", { userAgent: navigator.userAgent, value: 1 });

  document.addEventListener("click", function(e) {
    var el = e.target;
    var tracked = el.closest("[data-track]");
    if (tracked) {
      sendEvent("click", { elementId: tracked.getAttribute("data-track") || "" });
    }

    fetch(apiUrl + "/analytics/heatmap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pageId: pageId,
        eventType: "click",
        xCoordinate: e.clientX,
        yCoordinate: e.clientY,
        elementId: tracked ? tracked.getAttribute("data-track") : ""
      })
    }).catch(function(){});
  });

  window.addEventListener("scroll", function() {
    var scrollDepth = Math.round((window.scrollY + window.innerHeight) / document.documentElement.scrollHeight * 100);
    if (scrollDepth !== window._lastScrollDepth) {
      window._lastScrollDepth = scrollDepth;
      fetch(apiUrl + "/analytics/heatmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageId: pageId, eventType: "scroll", scrollDepth: scrollDepth })
      }).catch(function(){});
    }
  }, { passive: true });
})();
</script>
`;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.name}</title>
  <style>${page.cssContent || ""}</style>
</head>
<body>
  ${page.htmlContent || ""}
  <script>${page.jsContent || ""}</script>
  ${trackingScript}
</body>
</html>`;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(html);
  } catch (error: any) {
    console.error("Render page error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

router.get("/:id", authMiddleware, async (req: Request, res: Response) => {
  try {
    const page = await prisma.landingPage.findFirst({
      where: {
        id: req.params.id,
        userId: req.user!.userId,
      },
    });

    if (!page) {
      res.status(404).json({ error: "Page not found", code: "NOT_FOUND" });
      return;
    }

    res.json({ page });
  } catch (error: any) {
    console.error("Get page error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

router.put("/:id", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, slug, htmlContent, cssContent, jsContent, status, metadata, gjs_data } = req.body;

    const existing = await prisma.landingPage.findFirst({
      where: { id, userId: req.user!.userId },
    });

    if (!existing) {
      res.status(404).json({ error: "Page not found", code: "NOT_FOUND" });
      return;
    }

    if (slug && slug !== existing.slug) {
      const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
      if (!slugRegex.test(slug)) {
        res.status(400).json({ error: "Slug must be lowercase alphanumeric with hyphens", code: "VALIDATION_ERROR" });
        return;
      }

      const slugTaken = await prisma.landingPage.findUnique({
        where: { slug },
        select: { id: true },
      });

      if (slugTaken && slugTaken.id !== id) {
        res.status(409).json({ error: "A page with this slug already exists", code: "SLUG_TAKEN" });
        return;
      }
    }

    const updateData: any = {};
    if (name !== undefined) updateData.name = name;
    if (slug !== undefined) updateData.slug = slug;
    if (htmlContent !== undefined) updateData.htmlContent = htmlContent;
    if (cssContent !== undefined) updateData.cssContent = cssContent;
    if (jsContent !== undefined) updateData.jsContent = jsContent;
    if (status !== undefined) {
      if (!["DRAFT", "PUBLISHED"].includes(status)) {
        res.status(400).json({ error: "Status must be DRAFT or PUBLISHED", code: "VALIDATION_ERROR" });
        return;
      }
      updateData.status = status;
    }

    if (gjs_data !== undefined) {
      updateData.htmlContent = gjs_data.html || gjs_data;
      updateData.cssContent = gjs_data.css || "";
      updateData.jsContent = gjs_data.js || "";
    }

    if (metadata !== undefined) {
      updateData.metadata = metadata;
    }

    const page = await prisma.landingPage.update({
      where: { id },
      data: updateData,
    });

    res.json({ page });
  } catch (error: any) {
    console.error("Update page error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

router.delete("/:id", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const existing = await prisma.landingPage.findFirst({
      where: { id, userId: req.user!.userId },
    });

    if (!existing) {
      res.status(404).json({ error: "Page not found", code: "NOT_FOUND" });
      return;
    }

    await prisma.landingPage.delete({
      where: { id },
    });

    res.json({ success: true, message: "Page deleted successfully" });
  } catch (error: any) {
    console.error("Delete page error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

export default router;
