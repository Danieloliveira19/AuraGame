import { Router } from "express";
import AuthController from "../controllers/AuthController";

const router = Router();

router.get("/login", AuthController.showLogin);
router.get("/register", AuthController.showRegister);

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);

export default router;