import { Router } from "express";
import { ProductController } from "../controllers/product.controller";
import { validateData } from "../middlewares/validateData";
import { createProductSchema, productParamsSchema, productQuerySchema } from "../schemas/product.schema";

export const productRouter = Router();
const productController = new ProductController();

productRouter.get("/", validateData(productQuerySchema, "query"), productController.index);
productRouter.post("/", validateData(createProductSchema, "body"), productController.store);
productRouter.delete("/:id", validateData(productParamsSchema, "params"), productController.destroy);
