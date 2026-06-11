import { Request, Response } from "express";
import { randomUUID } from "crypto";
import { CreateProductInput, ProductParams, ProductQuery } from "../schemas/product.schema";

type Product = {
  id: string;
  name: string;
  price: number;
  categoryId: string;
};

const products: Product[] = [
  {
    id: "ab0ac85f-fc42-470f-a68f-0a484ae7724d",
    name: "Notebook",
    price: 3899.9,
    categoryId: "7ebc0d92-67b2-49b8-9564-193f8f2381d2"
  },
  {
    id: "33f1fc63-f108-48c5-b984-59b953a8b45f",
    name: "Clean Code",
    price: 119.9,
    categoryId: "cb581895-f3ec-4ea8-a799-9aa2e5a28c36"
  }
];

export class ProductController {
  index(_req: Request, res: Response) {
    const { category } = res.locals.query as ProductQuery;
    const filteredProducts = category
      ? products.filter((product) => product.categoryId === category)
      : products;

    return res.status(200).json({
      filters: {
        category: category ?? null
      },
      total: filteredProducts.length,
      data: filteredProducts
    });
  }

  store(req: Request, res: Response) {
    const data = res.locals.body as CreateProductInput;
    const product = {
      id: randomUUID(),
      ...data
    };

    products.push(product);

    return res.status(201).json(product);
  }

  destroy(req: Request, res: Response) {
    const { id } = res.locals.params as ProductParams;
    const productIndex = products.findIndex((product) => product.id === id);

    if (productIndex === -1) {
      return res.status(404).json({ message: "Product not found" });
    }

    products.splice(productIndex, 1);

    return res.status(204).send();
  }
}
