import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../types/product";

interface CartItem {
    product: Product;
    quantity: number;
}

interface CartStore {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeItem: (id: Product['id']) => void;
    updateQuantity: (id: Product['id'], quantity: number) => void;
    increaseByOne: (id: Product['id']) => void;
    decreaseByOne: (id: Product['id']) => void;
    clearAllCart: () => void;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
        cart: [],
        addToCart: (product) => {
            const state = get();
            const existingItem = state.cart.find(
                (item) => item.product.id === product.id     
            );

            if (existingItem) {
                const updatedCart = state.cart.map((item) => 
                    item.product.id === product.id 
                    ? {...item, quantity: item.quantity + 1} : item
                );

                set({ cart: updatedCart });
                return;
            }

            set({ cart: [...state.cart, { product, quantity: 1 }] });
        },
        removeItem: (id) => set((state) => ({
            cart: state.cart.filter((item) => item.product.id !== id)
        })),
        updateQuantity: (id, quantity) => set((state) => ({
            cart: state.cart.map((item) => item.product.id === id ? {...item, quantity } : item)
        })),
        increaseByOne: (id) => set((state) => ({
            cart: state.cart.map((item) => item.product.id === id ? {...item, quantity: item.quantity + 1} : item)
        })),
        decreaseByOne: (id) => set((state) => ({
            cart: state.cart.map((item) => item.product.id === id ? {...item, quantity: item.quantity - 1} : item)
        })),
        clearAllCart: () => set({ cart: [] })
        }),
        {
            name: 'cart-storage'
        }
    )
)
