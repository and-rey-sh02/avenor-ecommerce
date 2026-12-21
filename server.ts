import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { PRODUCTS, CATEGORIES, BRANDS } from './src/data/products.js';
import { Order } from './src/types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory order store
  const savedOrders: Order[] = [];

  // API Routes
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', brand: 'AVENOR' });
  });

  app.get('/api/categories', (_req, res) => {
    res.json(CATEGORIES);
  });

  app.get('/api/brands', (_req, res) => {
    res.json(BRANDS);
  });

  app.get('/api/products', (req, res) => {
    let result = [...PRODUCTS];
    const { q, category, brand, size, sort, minPrice, maxPrice, onlyNew, onlySale } = req.query;

    if (q && typeof q === 'string') {
      const term = q.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.brand.name.toLowerCase().includes(term) ||
          p.category.name.toLowerCase().includes(term)
      );
    }

    if (category && typeof category === 'string' && category !== 'all') {
      result = result.filter((p) => p.category.slug === category || p.category.id === category);
    }

    if (brand && typeof brand === 'string' && brand !== 'all') {
      result = result.filter((p) => p.brand.slug === brand || p.brand.id === brand);
    }

    if (size && typeof size === 'string' && size !== 'all') {
      result = result.filter((p) => p.sizes.some((s) => s.name === size && s.available));
    }

    if (minPrice) {
      result = result.filter((p) => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter((p) => p.price <= Number(maxPrice));
    }

    if (onlyNew === 'true') {
      result = result.filter((p) => p.isNewArrival);
    }

    if (onlySale === 'true') {
      result = result.filter((p) => p.isSale);
    }

    if (sort) {
      if (sort === 'price-asc') {
        result.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        result.sort((a, b) => b.price - a.price);
      } else if (sort === 'newest') {
        result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
      }
    }

    res.json(result);
  });

  app.get('/api/products/:idOrSlug', (req, res) => {
    const { idOrSlug } = req.params;
    const product = PRODUCTS.find((p) => p.id === idOrSlug || p.slug === idOrSlug);

    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    res.json(product);
  });

  app.get('/api/search', (req, res) => {
    const query = String(req.query.q || '').toLowerCase().trim();
    if (!query) {
      res.json([]);
      return;
    }

    const matches = PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.name.toLowerCase().includes(query) ||
        p.brand.name.toLowerCase().includes(query)
    );

    res.json(matches);
  });

  app.post('/api/orders', (req, res) => {
    try {
      const orderData = req.body as Order;
      if (!orderData || !orderData.items || orderData.items.length === 0) {
        res.status(400).json({ error: 'Invalid order payload' });
        return;
      }

      savedOrders.push(orderData);
      console.log(`[AVENOR API] Order created successfully: #${orderData.orderNumber}`);

      res.status(201).json({
        success: true,
        order: orderData,
        message: 'Order created successfully',
      });
    } catch (err) {
      res.status(500).json({ error: 'Failed to process order' });
    }
  });

  // Vite middleware or static serving
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[AVENOR] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
