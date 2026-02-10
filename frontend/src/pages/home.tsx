import { useCartStore } from "../store/useCartStore";
import { List } from "lucide-react";
import { ArrowCarousel } from "../components/arrowCarousel";
import { useState } from "react";
import { useProductStore } from "../store/useProductStore";
import { Link } from "react-router";

export function Home() {
    const products = useProductStore((state) => state.products)
    const addItem = useCartStore((state) => state.addToCart)
    const categories = ["Todos", ...new Set(products.map((p) => p.category))];
    const [selectedCategory, setSelectedCategory] = useState('Todos')
    const filteredProducts = selectedCategory === 'Todos' ? 
        products : products.filter(p => p.category === selectedCategory);

    return (
        <section className="w-full max-w-7xl m-auto pb-12 md:pb-24">
            <h1 className="flex items-center justify-start md:justify-center font-bold text-4xl p-8 md:text-5xl md:mt-8">Conheça Nossos Produtos</h1>
            <div className="pb-8 md:pb-12 px-8">
                <div className="flex items-center justify-start md:mt-8">
                    <List size={24} className="text-green-400 stroke-3 md:stroke-4"/>
                    <h1 className="text-xl md:text-2xl px-2 font-extrabold md:tracking-wide uppercase">Categorias</h1>
                </div>  
                <ArrowCarousel>
                    {categories.map((category) => (
                        <button key={category} 
                            onClick={() => setSelectedCategory(category)}
                            className={`py-1 px-3 border-2 rounded-md transition duration-300 font-semibold text-lg md:text-xl shadow-md cursor-pointer hover:bg-orange-900 hover:text-white/85 hover:border-orange-900
                            ${selectedCategory === category ? "bg-orange-900 text-white/85 border-orange-900" : "border-orange-900 text-orange-900"}`}>
                            {category}
                        </button>
                    ))}
                </ArrowCarousel>
            </div>
            <div className="flex flex-wrap gap-6 md:gap-12 items-center justify-center">
                {filteredProducts.map((product) => (
                    <div key={product.id} className="bg-white w-32 h-64 md:h-96 md:w-full max-w-3xs flex flex-col justify-center rounded-lg shadow-lg">
                        <Link to={`/product/${product.id}`} className="flex flex-col flex-1">
                            <img src={product.image} 
                                alt={product.name} 
                                onError={(e) => { e.currentTarget.src = "https://placehold.co/300?text=Imagem+Indisponível" }} 
                                className="p-3 rounded-2xl md:rounded-3xl object-cover"/>

                            <h2 className="px-4 pb-1 text-sm md:text-base font-bold line-clamp-2">{product.name}</h2>

                            <p className="px-4 md:pb-2 text-sm md:text-lg text-orange-900 font-semibold">{product.price?.toLocaleString('pt-br', { style: 'currency', currency: 'BRL' }) || "Preço sob consulta"}</p>
                        </Link>
                        <button type="button" onClick={() => addItem(product)} className="bg-green-400 text-xs md:text-base font-semibold py-1 md:py-2 md:px-1 rounded-full cursor-pointer m-2 md:m-4 hover:scale-103 hover:brightness-75 hover:shadow-xl transition duration-300 active:scale-98">Adicionar ao Carrinho</button>
                    </div>
                ))}
            </div>
        </section>
    )
}