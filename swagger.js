import fs from 'node:fs';

const idParam = {
  name: 'id',
  in: 'path',
  required: true,
  schema: { type: 'integer', minimum: 1 }
};

const jsonBody = (schemaName) => ({
  required: true,
  content: {
    'application/json': {
      schema: { $ref: `#/components/schemas/${schemaName}` }
    }
  }
});

const document = {
  openapi: '3.0.0',
  info: {
    title: 'Product API',
    version: '1.0.0',
    description: 'Documentation de l’API REST de gestion des produits'
  },
  servers: [{ url: 'http://localhost:3000', description: 'Serveur local' }],
  tags: [{ name: 'Products', description: 'Gestion des produits' }],
  paths: {
    '/api/products': {
      get: {
        tags: ['Products'],
        summary: 'Lister tous les produits',
        responses: { 200: { description: 'Liste des produits' } }
      },
      post: {
        tags: ['Products'],
        summary: 'Créer un produit',
        requestBody: jsonBody('ProductInput'),
        responses: {
          201: { description: 'Produit créé' },
          400: { description: 'Données invalides' }
        }
      }
    },
    '/api/products/{id}': {
      get: {
        tags: ['Products'],
        summary: 'Obtenir un produit par ID',
        parameters: [idParam],
        responses: {
          200: { description: 'Produit trouvé' },
          400: { description: 'Identifiant invalide' },
          404: { description: 'Produit non trouvé' }
        }
      },
      put: {
        tags: ['Products'],
        summary: 'Mettre à jour un produit',
        parameters: [idParam],
        requestBody: jsonBody('ProductInput'),
        responses: {
          200: { description: 'Produit mis à jour' },
          400: { description: 'Données invalides' },
          404: { description: 'Produit non trouvé' }
        }
      },
      patch: {
        tags: ['Products'],
        summary: 'Modifier partiellement un produit',
        parameters: [idParam],
        requestBody: jsonBody('ProductPatch'),
        responses: {
          200: { description: 'Produit modifié' },
          400: { description: 'Données invalides' },
          404: { description: 'Produit non trouvé' }
        }
      },
      delete: {
        tags: ['Products'],
        summary: 'Supprimer un produit',
        parameters: [idParam],
        responses: {
          204: { description: 'Produit supprimé' },
          400: { description: 'Identifiant invalide' },
          404: { description: 'Produit non trouvé' }
        }
      }
    }
  },
  components: {
    schemas: {
      ProductInput: {
        type: 'object',
        required: ['name', 'price', 'stock'],
        properties: {
          name: { type: 'string', example: 'Écran 24 pouces' },
          price: { type: 'number', minimum: 0, example: 199.99 },
          stock: { type: 'integer', minimum: 0, example: 10 }
        }
      },
      ProductPatch: {
        type: 'object',
        properties: {
          name: { type: 'string', example: 'Écran 27 pouces' },
          price: { type: 'number', minimum: 0, example: 249.99 },
          stock: { type: 'integer', minimum: 0, example: 8 }
        }
      },
      Product: {
        allOf: [
          { $ref: '#/components/schemas/ProductInput' },
          {
            type: 'object',
            properties: { id: { type: 'integer', example: 1 } }
          }
        ]
      }
    }
  }
};

const outputFile = new URL('./src/docs/swagger-output.json', import.meta.url);

fs.mkdirSync(new URL('./src/docs/', import.meta.url), { recursive: true });
fs.writeFileSync(outputFile, JSON.stringify(document, null, 2));