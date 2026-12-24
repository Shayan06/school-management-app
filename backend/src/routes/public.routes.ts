import { Router } from "express";
import { rolesController } from "../controllers/public.controller";

const router = Router();

router.get("/roles", rolesController);
export default router;