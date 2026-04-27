import { Router } from "express"
import { loginAdmin, loginStudent } from "../controllers/auth.controller"
import { loginSchema } from "../validators/auth.validator"
import { validate } from "../middlewares/validate.middleware"

const router = Router();


router.post("/admin/login", validate(loginSchema), loginAdmin);
router.post("/student/login", validate(loginSchema), loginStudent);

export default router