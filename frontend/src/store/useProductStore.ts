import { create } from "zustand";
import type { Product } from "../types/product";
import { productService } from "../services/productService";

interface Products {
    products: Product[];
    fetchProducts: () => Promise<void>
}

export const useProductStore = create<Products>((set) => ({
    products: [],
    fetchProducts: async () => {
        try{
            const data = await productService.getProducts();
            set({ products: data });
        } catch (error) {
            console.error("Erro ao buscar produtos:", error);
        }
    }
}))