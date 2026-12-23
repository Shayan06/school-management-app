import { Router } from "express";
import { getProfileController } from "../controllers/user.controller";
import { isAuthenticated } from "../middlewares/auth.middleware";

const router = Router();

router.get("/me",isAuthenticated, getProfileController);
export default router;