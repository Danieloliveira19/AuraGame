import { Router } from "express";
import UserController from "../controllers/UserController";

const router = Router();

router.get("/", UserController.list);

router.get("/create", UserController.showCreate);
router.post("/create", UserController.create);

router.get("/edit/:id", UserController.showEdit);
router.post("/edit/:id", UserController.update);

router.post("/delete/:id", UserController.delete);

export default router;