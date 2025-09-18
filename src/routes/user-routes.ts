import { Router } from "express";

import { ProductController } from "../controllers/products-controller.js";

const userRoutes = Router();

const productController = new ProductController();

userRoutes.get("/", productController.index);
userRoutes.get("/:id", productController.show);
userRoutes.post("/", productController.create);
userRoutes.delete("/:id", productController.delete);

export { userRoutes };
