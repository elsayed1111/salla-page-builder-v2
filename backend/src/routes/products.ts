import { Router, Request, Response } from "express";
import axios from "axios";
import prisma from "../lib/prisma";
import { authMiddleware } from "../middleware/auth";
import sallaConfig from "../config/salla";

const router = Router();

router.get("/", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { page = "1", per_page = "20", keyword } = req.query;

    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { accessToken: true },
    });

    if (!user?.accessToken) {
      res.status(401).json({ error: "Salla access token not found. Please reconnect your Salla account.", code: "NO_SALLA_TOKEN" });
      return;
    }

    const params = new URLSearchParams({
      page: String(page),
      per_page: String(per_page),
    });

    if (keyword) {
      params.append("keyword", String(keyword));
    }

    const response = await axios.get(`${sallaConfig.apiBaseUrl}/products`, {
      headers: {
        Authorization: `Bearer ${user.accessToken}`,
        "Content-Type": "application/json",
      },
      params,
    });

    res.json(response.data);
  } catch (error: any) {
    console.error("Fetch products error:", error.response?.data || error.message);

    if (error.response?.status === 401) {
      res.status(401).json({ error: "Salla token expired", code: "SALLA_TOKEN_EXPIRED" });
      return;
    }

    res.status(500).json({ error: "Failed to fetch products", code: "FETCH_ERROR" });
  }
});

export default router;
