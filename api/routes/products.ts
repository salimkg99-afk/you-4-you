import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { Product } from '../models/product.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '../data/products.json');

// Helper to read products
async function readProducts(): Promise<Product[]> {
  try {
    const data = await fs.readFile(dataPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading products:', error);
    return [];
  }
}

// Helper to write products
async function writeProducts(products: Product[]): Promise<void> {
  await fs.writeFile(dataPath, JSON.stringify(products, null, 2), 'utf-8');
}

// Get all products
router.get('/', async (req, res) => {
  const products = await readProducts();
  res.json(products);
});

// Add new product
router.post('/', async (req, res) => {
  const products = await readProducts();
  const newProduct: Product = {
    ...req.body,
    id: Date.now().toString(),
    order: products.length + 1
  };
  products.push(newProduct);
  await writeProducts(products);
  res.status(201).json(newProduct);
});

// Update product
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const products = await readProducts();
  const index = products.findIndex(p => p.id === id);
  
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    await writeProducts(products);
    res.json(products[index]);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  let products = await readProducts();
  const initialLength = products.length;
  products = products.filter(p => p.id !== id);
  
  if (products.length < initialLength) {
    await writeProducts(products);
    res.status(204).send();
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// Reorder products
router.post('/reorder', async (req, res) => {
  const { productIds } = req.body; // Array of IDs in new order
  const products = await readProducts();
  
  const reorderedProducts = productIds.map((id: string, index: number) => {
    const product = products.find(p => p.id === id);
    if (product) {
      return { ...product, order: index + 1 };
    }
    return null;
  }).filter(Boolean) as Product[];

  await writeProducts(reorderedProducts);
  res.json(reorderedProducts);
});

export default router;
