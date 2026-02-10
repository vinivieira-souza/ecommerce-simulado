import { api } from "./api";
import type { Product } from "../types/product";

export const productService = {
    getProducts: async (): Promise<Product[]> => {
        const response = await api.get<Product[]>('/products');
        return response.data;
    },

    getProductByID: async (id: string): Promise<Product[]> => {
        const response = await api.get<Product[]>(`/products/${id}`);
        return response.data;
    }
}