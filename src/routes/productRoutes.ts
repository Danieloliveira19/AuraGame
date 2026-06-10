import { Router } from "express";
import ProductController from "../controllers/ProductController";

const router = Router();

router.get("/", ProductController.list);
router.get("/edit/:id", ProductController.showEdit);
router.get("/create", ProductController.showCreate);

router.post("/create", ProductController.create);
router.post("/edit/:id", ProductController.update);
router.post("/delete/:id", ProductController.delete);

export default router;