import { Router } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import historyRouter from "./history";
import galleryRouter from "./gallery";
import kiosksRouter from "./kiosks";
import reviewsRouter from "./reviews";
import statsRouter from "./stats";
import eventsRouter from "./events";

const router = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/history", historyRouter);
router.use("/gallery", galleryRouter);
router.use("/kiosks", kiosksRouter);
router.use("/reviews", reviewsRouter);
router.use("/stats", statsRouter);
router.use("/events", eventsRouter);

export default router;
