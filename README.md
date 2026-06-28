# TechLab API - Catálogo de Productos

API REST desarrollada en Node.js y Express con persistencia en Firebase Firestore en la nube, protegida mediante JSON Web Tokens (JWT).

## URL de Producción
- **Deploy:** https://api-techlab-products.vercel.app

## Endpoints Públicos
- `GET /api/products` - Listar todos los productos.
- `GET /api/products/:id` - Obtener un producto específico.

## Autenticación
- `POST /auth/login` - Generar Bearer Token.
  - **Email:** admin@techlab.com
  - **Password:** admin1234

## Endpoints Protegidos (Requieren Bearer Token)
- `POST /api/products/create` - Registrar un nuevo producto (Valida nombres duplicados).
- `PUT /api/products/:id` - Actualizar un producto existente.
- `DELETE /api/products/:id` - Eliminar un producto del catálogo.