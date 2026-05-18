import { Router, Request, Response } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import prisma from "../lib/prisma";
import { authMiddleware } from "../middleware/auth";

const router = Router();

const uploadsDir = path.join(process.cwd(), "public", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/webp",
    "image/svg+xml",
    "application/pdf",
    "application/json",
    "text/css",
    "application/javascript",
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`File type ${file.mimetype} is not allowed`));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
});

router.post("/", authMiddleware, upload.single("file"), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded", code: "NO_FILE" });
      return;
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    const apiUrl = process.env.API_URL || "http://localhost:3001/api/v1";

    const asset = await prisma.asset.create({
      data: {
        userId: req.user!.userId,
        fileUrl: `${apiUrl}${fileUrl}`,
        fileType: req.file.mimetype,
      },
    });

    res.status(201).json({
      asset,
      url: `${apiUrl}${fileUrl}`,
    });
  } catch (error: any) {
    console.error("Upload asset error:", error);
    res.status(500).json({ error: error.message || "Internal server error", code: "UPLOAD_ERROR" });
  }
});

router.get("/", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { type } = req.query;

    const where: any = { userId: req.user!.userId };
    if (type) {
      where.fileType = { startsWith: String(type) };
    }

    const assets = await prisma.asset.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    res.json({ assets });
  } catch (error: any) {
    console.error("List assets error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

router.delete("/:id", authMiddleware, async (req: Request, res: Response) => {
  try {
    const asset = await prisma.asset.findFirst({
      where: {
        id: req.params.id,
        userId: req.user!.userId,
      },
    });

    if (!asset) {
      res.status(404).json({ error: "Asset not found", code: "NOT_FOUND" });
      return;
    }

    const urlPath = asset.fileUrl.replace(process.env.API_URL || "http://localhost:3001/api/v1", "");
    const filePath = path.join(process.cwd(), "public", urlPath);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await prisma.asset.delete({
      where: { id: req.params.id },
    });

    res.json({ success: true, message: "Asset deleted successfully" });
  } catch (error: any) {
    console.error("Delete asset error:", error);
    res.status(500).json({ error: "Internal server error", code: "INTERNAL_ERROR" });
  }
});

export default router;
