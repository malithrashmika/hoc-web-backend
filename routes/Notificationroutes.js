import express from "express";
import { getStats, listNotifications, sendNotification } from "../controllers/Notificationcontroller.js";

const router = express.Router();

router.get("/stats", getStats);
router.get("/",      listNotifications);
router.post("/",     sendNotification);

export default router;