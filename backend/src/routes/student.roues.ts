import { Router } from "express";
import { authorize } from "../middlewares/authorize.middleware";
import { studentController } from "../controllers/student.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.get("/students",authenticate,authorize("STUDENT_VIEW"), studentController);
export default router;