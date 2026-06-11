import { Router } from "express";
import { CategoryController } from "../controllers/category.controller";
import { validateData } from "../middlewares/validateData";
import {
  categoryParamsSchema,
  categoryQueryPaginationSchema,
  createCategorySchema,
  updateCategorySchema
} from "../schemas/category.schema";

export const categoryRouter = Router();
const categoryController = new CategoryController();

categoryRouter.get("/", validateData(categoryQueryPaginationSchema, "query"), categoryController.index);
categoryRouter.get("/:id", validateData(categoryParamsSchema, "params"), categoryController.show);
categoryRouter.post("/", validateData(createCategorySchema, "body"), categoryController.store);
categoryRouter.put(
  "/:id",
  validateData(categoryParamsSchema, "params"),
  validateData(updateCategorySchema, "body"),
  categoryController.update
);
categoryRouter.delete("/:id", validateData(categoryParamsSchema, "params"), categoryController.destroy);
