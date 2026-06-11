import { Request, Response } from "express";
import { randomUUID } from "crypto";
import {
  CategoryPaginationQuery,
  CategoryParams,
  CreateCategoryInput,
  UpdateCategoryInput
} from "../schemas/category.schema";

type Category = {
  id: string;
  name: string;
};

const categories: Category[] = [
  { id: "7ebc0d92-67b2-49b8-9564-193f8f2381d2", name: "Eletronicos" },
  { id: "cb581895-f3ec-4ea8-a799-9aa2e5a28c36", name: "Livros" },
  { id: "c9eb9b56-df2b-42ee-b90b-073eaf4ed97c", name: "Casa e Decoracao" }
];

export class CategoryController {
  index(_req: Request, res: Response) {
    const { page, size } = res.locals.query as CategoryPaginationQuery;
    const start = (page - 1) * size;
    const paginatedCategories = categories.slice(start, start + size);

    return res.status(200).json({
      page,
      size,
      total: categories.length,
      data: paginatedCategories
    });
  }

  show(req: Request, res: Response) {
    const { id } = res.locals.params as CategoryParams;
    const category = categories.find((item) => item.id === id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    return res.status(200).json(category);
  }

  store(req: Request, res: Response) {
    const { name } = res.locals.body as CreateCategoryInput;
    const category = {
      id: randomUUID(),
      name
    };

    categories.push(category);

    return res.status(201).json(category);
  }

  update(req: Request, res: Response) {
    const { id } = res.locals.params as CategoryParams;
    const data = res.locals.body as UpdateCategoryInput;
    const category = categories.find((item) => item.id === id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    Object.assign(category, data);

    return res.status(200).json(category);
  }

  destroy(req: Request, res: Response) {
    const { id } = res.locals.params as CategoryParams;
    const categoryIndex = categories.findIndex((item) => item.id === id);

    if (categoryIndex === -1) {
      return res.status(404).json({ message: "Category not found" });
    }

    categories.splice(categoryIndex, 1);

    return res.status(204).send();
  }
}
