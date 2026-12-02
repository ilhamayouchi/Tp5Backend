// src/server.js
import 'dotenv/config';
import fs from 'node:fs';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import productRoutes from './routes/product.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app = express();
const PORT = process.env.PORT || 3000;

const swaggerFile = new URL('./docs/swagger-output.json', import.meta.url);

// Génération automatique de la documentation
await import('../swagger.js');

// Chargement du fichier Swagger JSON
const swaggerDocument = JSON.parse(fs.readFileSync(swaggerFile, 'utf8'));

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API Produits opérationnelle' });
});

app.use('/api/products', productRoutes);

// Documentation OpenAPI au format JSON
app.get('/api-docs.json', (req, res) => {
  res.json(swaggerDocument);
});

// Interface interactive Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// 404 : aucune route ne correspond
app.use((req, res, next) => {
  const error = new Error('Route non trouvée');
  error.status = 404;
  next(error);
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});