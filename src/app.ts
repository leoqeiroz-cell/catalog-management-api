import express from "express";
import { categoryRouter } from "./routers/category.router";
import { productRouter } from "./routers/product.router";

export const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  return res.status(200).json({
    message: "Catalog Management API",
    resources: ["/category", "/products"]
  });
});

app.use("/category", categoryRouter);
app.use("/products", productRouter);
