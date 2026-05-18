import { Router } from "express";
import authRoutes from "./auth";
import sallaRoutes from "./salla";
import pagesRoutes from "./pages";
import templatesRoutes from "./templates";
import elementsRoutes from "./elements";
import productsRoutes from "./products";
import assetsRoutes from "./assets";
import analyticsRoutes from "./analytics";
import appFunctionsRoutes from "./app-functions";

const router = Router();

router.use("/auth", authRoutes);
router.use("/salla", sallaRoutes);
router.use("/pages", pagesRoutes);
router.use("/templates", templatesRoutes);
router.use("/elements", elementsRoutes);
router.use("/products", productsRoutes);
router.use("/assets", assetsRoutes);
router.use("/analytics", analyticsRoutes);
router.use("/app-functions", appFunctionsRoutes);

export default router;
