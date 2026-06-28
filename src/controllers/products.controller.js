import { ProductsService } from '../services/products.service.js';

export const ProductsController = {
    
    // GET /api/products
    getAll: async (req, res) => {
        try {
            const products = await ProductsService.getAllProducts();
            res.status(200).json(products);
        } catch (error) {
            res.status(error.status || 500).json({
                status: error.status || 500,
                message: error.message || 'Error interno del servidor al obtener los productos.'
            });
        }
    },

    // GET /api/products/:id
    getById: async (req, res) => {
        try {
            const { id } = req.params;
            const product = await ProductsService.getProductById(id);
            res.status(200).json(product);
        } catch (error) {
            res.status(error.status || 500).json({
                status: error.status || 500,
                message: error.message
            });
        }
    },

    // POST /api/products/create
    create: async (req, res) => {
        try {
            const productData = req.body;

            
            if (!productData.nombre || productData.precio === undefined) {
                return res.status(400).json({
                    status: 400,
                    message: 'Faltan campos obligatorios: nombre y precio son requeridos.'
                });
            }

            
            productData.precio = parseFloat(productData.precio);

            if (isNaN(productData.precio)) {
                return res.status(400).json({
                    status: 400,
                    message: 'El campo precio debe ser un número válido.'
                });
            }

            
            const newProduct = await ProductsService.createProduct(productData);
            
            res.status(201).json({
                message: 'Producto creado exitosamente.',
                data: newProduct
            });

        } catch (error) {
            res.status(error.status || 500).json({
                status: error.status || 500,
                message: error.message || 'Error interno al crear el producto.'
            });
        }
    },

    // DELETE /api/products/:id
    delete: async (req, res) => {
        try {
            const { id } = req.params;
            await ProductsService.deleteProduct(id);
            res.status(200).json({
                message: `El producto con ID ${id} fue eliminado correctamente.`
            });
        } catch (error) {
            res.status(error.status || 500).json({
                status: error.status || 500,
                message: error.message
            });
        }
    },

    // PUT /api/products/:id
    update: async (req, res) => {
        try {
            const { id } = req.params;
            const updatedData = req.body;

            
            if (updatedData.nombre === "" || updatedData.precio === "") {
                return res.status(400).json({
                    status: 400,
                    message: "Los campos nombre o precio no pueden estar vacíos."
                });
            }

            
            if (updatedData.precio !== undefined) {
                updatedData.precio = parseFloat(updatedData.precio);
                if (isNaN(updatedData.precio)) {
                    return res.status(400).json({
                        status: 400,
                        message: "El campo precio debe ser un número válido."
                    });
                }
            }

            const updatedProduct = await ProductsService.updateProduct(id, updatedData);
            
            res.status(200).json({
                message: "Producto actualizado exitosamente.",
                data: updatedProduct
            });

        } catch (error) {
            res.status(error.status || 500).json({
                status: error.status || 500,
                message: error.message || "Error interno al actualizar el producto."
            });
        }
    }
};