import { useCartStore } from "../store/useCartStore"
import { useLoaderData } from "react-router"
import type { Product } from "../types/product"
import { BadgePlus } from "lucide-react";

export function ProductDetails() {
    const product = useLoaderData() as Product;
    const addItem = useCartStore((state) => state.addToCart)

    return (
        <section className="grid grid-cols-1 md:grid-cols-2 w-full max-w-7xl m-auto gap-12 md:gap-20 p-8 md:p-16">
            <div className="flex justify-center items-start">
                <img src={product.image} 
                alt={product.name} 
                onError={(e) => e.currentTarget.src = "https://placehold.co/300?text=Imagem+Indisponível"}
                className="w-full max-w-xl rounded-xl md:rounded-3xl shadow-lg" />
            </div>
            <div className="flex flex-col justify-center items-start">
                <h1 className="text-2xl md:text-4xl font-bold text-gray-900 pb-2">{product.name}</h1>
                <p className="text-base md:text-lg font-semibold text-gray-600 pb-4 md:pb-8">{product.description}</p>
                <p className="text-xl md:text-3xl font-bold text-orange-900 pb-8 md:pb-32">{product.price?.toLocaleString('pt-br', { style: 'currency', currency: 'BRL' })}</p>
                <button
                    onClick={() => addItem(product)}
                    className="flex self-center justify-center items-center gap-2 md:gap-4 bg-green-400 py-4 md:py-6 px-8 md:px-18 rounded-full cursor-pointer text-lg md:text-2xl font-bold shadow-md
                    transition duration-300 hover:brightness-75 hover:shadow-xl active:scale-95">
                    <BadgePlus className="stroke-3 size-6 md:size-8" />
                    Adicionar ao Carrinho</button>
            </div>
        </section>
    )
}