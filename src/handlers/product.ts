import { Request, Response } from "express";
import Product from "../models/Product.model";

export const getProducts = async (req: Request, res: Response) => {
  const products = await Product.findAll({
    order: [["id", "DESC"]],
  });
  res.status(200).json({ data: products });
};

export const getProductById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await Product.findByPk(Number(id));

  if (!product) {
    return res.status(404).json({ error: "Producto No Encontrado" });
  }

  res.status(200).json({ data: product });
};

export const createProduct = async (req: Request, res: Response) => {
  const product = await Product.create(req.body);
  res.status(201).json({ data: product });
};

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await Product.findByPk(+id);
  if (!product) {
    return res.status(404).json({ error: "Producto No Encontrado" });
  }
  await product.update(req.body);
  await product.save();
  res.status(201).json({ data: product });
};

export const updateAvailability = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await Product.findByPk(+id);
  if (!product) {
    return res.status(404).json({ error: "Producto No Encontrado" });
  }
  product.availability = !product.dataValues.availability;
  await product.save();
  res.status(201).json({ data: product });
};

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await Product.findByPk(+id);
  if (!product) {
    return res.status(404).json({ error: "Producto No Encontrado" });
  }
  await product.destroy();
  res.status(200).json({ data: "Producto Eliminado" });
};
