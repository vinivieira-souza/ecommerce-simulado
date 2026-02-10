import { Link } from "react-router"
import { useCartStore } from "../store/useCartStore"
import { Search, ShoppingCart } from "lucide-react";
import { useProductStore } from "../store/useProductStore";
import React, { useState } from "react";
import { useNavigate } from "react-router";

export function NavBar() {
    const cart = useCartStore((state) => state.cart)
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    const [searchTerm, setSearchTerm] = useState('');
    const products = useProductStore((state) => state.products);
    const navigate = useNavigate();

    const [activeIndex, setActiveIndex] = useState(-1);

    const suggestions = products.filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase())).slice(0, 5);

    const handleSelectProduct = (id: string) => {
        setSearchTerm('');
        navigate(`/product/${id}`);
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (suggestions.length === 0) return;

        if (e.key === 'ArrowUp') {
            e.preventDefault()
            setActiveIndex((prev) => (prev > -1 ? prev - 1 : prev))
        }

        else if (e.key === 'ArrowDown') {
            e.preventDefault()
            setActiveIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : prev))
        }

        else if (e.key === 'Enter') {
            const selected = suggestions[activeIndex] || suggestions[0]
            if (selected) {
                handleSelectProduct(selected.id)
            }
        }
    }

    return (
        <nav className="grid grid-cols-2 md:grid-cols-3 items-center px-4 py-6 md:p-8 bg-orange-900">
            <div className="font-[Space_Grotesk] font-bold text-xl md:text-2xl text-green-400 md:ml-4">
                <Link to="/">
                    My E-Commerce.
                </Link>
            </div>
            <div className="relative col-span-2 md:col-span-1 md:col-start-2 row-start-2 md:row-start-auto mt-6 md:mt-0 justify-self-center flex bg-white/90 w-full max-w-2xl border-2 rounded-2xl p-1 gap-2">
                <div className="bg-green-400 rounded-xl p-2 inline-flex items-center justify-center">
                    <Search size={20} className="stroke-3" />
                </div>
                <input
                    type="text"
                    id="searchInput"
                    autoComplete="off"
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setActiveIndex(-1);
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Busque seu produto!"
                    className="bg-transparent outline-none w-full"
                />
                {searchTerm.length > 0 && (
                    <ul className="absolute bg-white border-gray-300 border-x border-b w-full z-50 top-12 left-0">
                        {suggestions.map((p, index) => (
                            <li
                                key={p.id}
                                onClick={() => handleSelectProduct(p.id)}
                                className={`flex items-center gap-2 text-sm font-semibold p-2 cursor-pointer border-t border-gray-300/85 ${index === activeIndex ? "bg-gray-400/20" : "hover:bg-gray-400/20"}`}>
                                <img
                                    src={p.image}
                                    alt={p.name}
                                    onError={(e) => e.currentTarget.src = "https://placehold.co/300?text=Indisponível"}
                                    className="w-8 rounded-md" />
                                {p.name}</li>
                        ))}</ul>
                )}
            </div>
            <div className="mr-4 text-white/90 justify-self-end">
                <Link to="/carrinho" className="relative">
                    <div className="hover:text-white/70 active:scale-95">
                        <ShoppingCart size={32} />
                        {totalItems > 0 && (
                            <span className="absolute text-base -top-2 -right-2 ">{totalItems}</span>
                        )}
                    </div>
                </Link>
            </div>
        </nav>
    )
}