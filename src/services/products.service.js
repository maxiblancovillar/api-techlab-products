import { ProductsModel } from '../models/products.model.js';

export const ProductsService = {
    getAllProducts: async () => {
        return await ProductsModel.getAll();
    },

    getProductById: async (id) => {
        const product = await ProductsModel.getById(id);
        if (!product) {
            const error = new Error(`El producto con ID ${id} no existe.`);
            error.status = 404;
            throw error;
        }
        return product;
    },

    createProduct: async (productData) => {
        
        const existingProduct = await ProductsModel.getByExactName(productData.nombre);
        
        if (existingProduct) {
            const error = new Error(`El producto con el nombre '${productData.nombre}' ya existe en el catálogo.`);
            error.status = 400; // Bad Request
            throw error;
        }

        
        return await ProductsModel.create(productData);
    },

    deleteProduct: async (id) => {
        
        await ProductsService.getProductById(id);
        return await ProductsModel.delete(id);
    },

    updateProduct: async (id, updatedData) => {
        
        await ProductsService.getProductById(id);

        if (updatedData.nombre) {
            const existingProduct = await ProductsModel.getByExactName(updatedData.nombre);
            if (existingProduct && existingProduct.id !== id) {
                const error = new Error(`Ya existe otro producto con el nombre '${updatedData.nombre}' en el catálogo.`);
                error.status = 400;
                throw error;
            }
        }
        return await ProductsModel.update(id, updatedData);
    }
};