import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import axios from "axios";
import prisma from "../lib/prisma";
import sallaConfig from "../config/salla";
import { JwtPayload } from "../middleware/auth";

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET || "salla-page-builder-secret-key-change-in-production";
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

router.get("/auth", (_req: Request, res: Response) => {
  const params = new URLSearchParams({
    client_id: sallaConfig.clientId,
    redirect_uri: sallaConfig.redirectUri,
    response_type: "code",
    scope: "offline_access",
  });

  const authUrl = `${sallaConfig.authorizeUrl}?${params.toString()}`;
  res.redirect(authUrl);
});

router.get("/auth/callback", async (req: Request, res: Response) => {
  try {
    const { code } = req.query;

    if (!code || typeof code !== "string") {
      res.status(400).json({ error: "Authorization code is required", code: "MISSING_CODE" });
      return;
    }

    const tokenResponse = await axios.post(
      sallaConfig.tokenUrl,
      new URLSearchParams({
        client_id: sallaConfig.clientId,
        client_secret: sallaConfig.clientSecret,
        grant_type: "authorization_code",
        code,
        redirect_uri: sallaConfig.redirectUri,
      }).toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    const { access_token, refresh_token } = tokenResponse.data;

    const userResponse = await axios.get(sallaConfig.userInfoUrl, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });

    const { id: merchantId, email } = userResponse.data.data || userResponse.data;

    const user = await prisma.user.upsert({
      where: { sallaMerchantId: BigInt(merchantId) },
      update: {
        email,
        accessToken: access_token,
        refreshToken: refresh_token || null,
      },
      create: {
        sallaMerchantId: BigInt(merchantId),
        email,
        accessToken: access_token,
        refreshToken: refresh_token || null,
      },
    });

    const jwtToken = jwt.sign(
      {
        userId: user.id,
        sallaMerchantId: Number(user.sallaMerchantId),
        email: user.email,
      } satisfies JwtPayload,
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.redirect(`${FRONTEND_URL}/auth/callback?token=${jwtToken}`);
  } catch (error: any) {
    console.error("Salla auth callback error:", error.response?.data || error.message);
    res.status(500).json({
      error: "Failed to authenticate with Salla",
      code: "AUTH_FAILED",
      details: error.response?.data || error.message,
    });
  }
});

export default router;
