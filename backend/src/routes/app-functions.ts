import { Router, Request, Response } from "express";
import prisma from "../lib/prisma";
import sallaConfig from "../config/salla";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  try {
    const event = req.body;
    const eventType = event?.event || event?.type;

    console.log("Salla App Function webhook received:", JSON.stringify(event, null, 2));

    switch (eventType) {
      case "app.store.authorize":
      case "app.installed": {
        const merchantId = event?.data?.merchant || event?.data?.merchant_id || event?.merchant;
        const email = event?.data?.email || event?.merchant_email;

        if (merchantId && email) {
          await prisma.user.upsert({
            where: { sallaMerchantId: BigInt(merchantId) },
            update: {
              email,
              accessToken: event?.data?.access_token || undefined,
              refreshToken: event?.data?.refresh_token || undefined,
            },
            create: {
              sallaMerchantId: BigInt(merchantId),
              email,
              accessToken: event?.data?.access_token || null,
              refreshToken: event?.data?.refresh_token || null,
            },
          });
        }
        break;
      }

      case "app.uninstalled": {
        const merchantId = event?.data?.merchant || event?.data?.merchant_id || event?.merchant;
        if (merchantId) {
          await prisma.user.updateMany({
            where: { sallaMerchantId: BigInt(merchantId) },
            data: { accessToken: null, refreshToken: null },
          });
        }
        break;
      }

      default:
        console.log("Unhandled Salla event type:", eventType);
    }

    res.json({ success: true });
  } catch (error: any) {
    console.error("App function error:", error);
    res.status(500).json({
      error: "Internal server error",
      code: "INTERNAL_ERROR",
      message: error.message,
    });
  }
});

export default router;
