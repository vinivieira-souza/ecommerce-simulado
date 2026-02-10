import { ShoppingCart, Minus, Plus, Trash2, ShoppingBag, FileCheck } from "lucide-react"
import { useCartStore } from "../store/useCartStore"
import { Link } from "react-router"
import { useState } from "react"

export function Cart() {
    const cart = useCartStore((state) => state.cart)
    const clearAll = useCartStore((state) => state.clearAllCart)
    const deleteItem = useCartStore((state) => state.removeItem)
    const increaseByOne = useCartStore((state) => state.increaseByOne)
    const decreaseByOne = useCartStore((state) => state.decreaseByOne)
    const udpateQuantity = useCartStore((state) => state.updateQuantity)

    const totalCart = cart.reduce((acc, item) => {
        return acc + (item.product.price * item.quantity)
    }, 0)

    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    const [activePopUp, setActivePopUp] = useState(false)

    return (
        <>
            {activePopUp && (
                <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center">
                    <div className="flex flex-col fixed z-60 items-center bg-white max-w-xl w-[90%] shadow-2xl px-8 py-10 rounded-xl">
                        <h1 className="text-xl uppercase font-bold text-gray-900 pb-2">Remover Produtos</h1>
                        <p className="text-center text-base font-medium text-gray-600 pb-12">Você tem certeza que deseja remover todos os produtos do carrinho?</p>
                        <div className="grid grid-cols-2 gap-6 w-full">
                            <button
                                onClick={() => { clearAll(); setActivePopUp(false) }}
                                className="border-2 border-orange-900 text-orange-900 font-bold rounded-md py-2 cursor-pointer">Sim</button>
                            <button
                                onClick={() => setActivePopUp(false)}
                                className="text-white bg-orange-900 font-bold rounded-md py-2 cursor-pointer">Não</button>
                        </div>
                    </div>
                </div>
            )}
            {cart.length > 0 ? (
                <section className="flex justify-center m-4 md:m-0 md:gap-12 flex-col md:flex-row">
                    <div className="order-last md:order-first flex flex-col items-center p-4 bg-white max-w-5xl w-full my-6 md:my-16 gap-4 shadow-xl rounded-lg">
                        <div className="flex items-center justify-between w-full pb-4">
                            <div className="flex items-center justify-center gap-2 pl-4">
                                <ShoppingBag className="text-green-400 stroke-3 size-5 md:size-6" />
                                <h1 className=" text-lg md:text-xl font-bold uppercase tracking-wide">Produtos</h1>
                            </div>
                            <button
                                onClick={() => setActivePopUp(true)}
                                className="py-4 flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <Trash2 className="text-red-600 stroke-3 size-4 md:size-5" />
                                <span className="text-red-600 text-base font-bold uppercase hidden md:inline">Remover todos os produtos</span>
                                <span className="text-red-600 text-sm font-bold uppercase md:hidden">Remover todos</span>
                            </button>
                        </div>
                        {cart.map((p) => (
                            <div key={p.product.id} className="flex flex-col md:flex-row justify-between w-full border-t border-gray-300 pt-6 md:pb-6 gap-4">
                                <div className="flex justify-start gap-6 md:gap-12 px-6">
                                    <img src={p.product.image} alt={p.product.name}
                                        className="w-16 md:w-24 object-contain" />
                                    <h1 className="text-sm md:text-xl font-semibold">{p.product.name}</h1>
                                </div>
                                <div className="flex md:flex-col justify-between md:justify-end gap-6 px-4 md:px-10">
                                    <p className="text-lg md:text-2xl pt-2 md:pt-0 font-semibold text-orange-900">{(p.product.price * p.quantity).toLocaleString('pt-br', { style: 'currency', currency: 'BRL' })}</p>
                                    <div className="grid grid-cols-3 items-center bg-gray-200 rounded-md overflow-hidden w-30 md:w-40 p-1">
                                        <button
                                            onClick={() => (p.quantity > 1 ? decreaseByOne(p.product.id) : deleteItem(p.product.id))}
                                            className="h-8 md:h-10 flex items-center justify-center cursor-pointer"
                                        >
                                            {p.quantity > 1 ? <Minus className="text-orange-900 stroke-2 size-5 md:size-6" /> : <Trash2 className="text-red-600 stroke-3 size-4 md:size-5" />}
                                        </button>
                                        <input
                                            type="number"
                                            min="1"
                                            value={p.quantity}
                                            onChange={(e) => udpateQuantity(p.product.id, Number(e.target.value))}
                                            className="h-8 md:h-10 text-center font-semibold text-base md:text-lg outline-none focus:border-2 focus:border-gray-900 rounded-md hide-spinner"
                                        />
                                        <button onClick={() => increaseByOne(p.product.id)} className="h-8 md:h-10 flex items-center justify-center cursor-pointer"><Plus className="text-orange-900 stroke-2 size-5 md:size-6" /></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-col items-center p-4 bg-white max-w-md max-h-fit w-full md:my-16 gap-4 shadow-xl rounded-lg">
                        <div className="flex items-center justify-start w-full gap-4 p-4">
                            <FileCheck className="text-green-400 stroke-3 size-5 md:size-6" />
                            <p className="text-lg md:text-xl font-bold uppercase tracking-wide">Resumo</p>
                        </div>
                        <div className="w-full py-4">
                            <div className="flex items-center justify-between border-b border-gray-200 px-4 md:px-8 pb-4">
                                <p>Valor dos Produtos:</p>
                                <p>{totalCart.toLocaleString('pt-br', { style: 'currency', currency: 'BRL' })}</p>
                            </div>
                            <div className="flex items-center justify-between border-b border-gray-200 px-4 md:px-8 py-4">
                                <p>Quantidade de Items:</p>
                                <p>{totalItems}</p>
                            </div>
                        </div>
                    </div>
                </section>
            ) : (
                <div className="flex flex-col items-center justify-center p-12 m-auto">
                    <h1 className="text-2xl md:text-3xl font-semibold pb-2 md:p-2 text-gray-900">O seu carrinho está vazio.</h1>
                    <p className="text-base md:text-lg font-medium pb-10 md:pb-16 text-gray-600">Continue olhando nossos produtos!</p>
                    <Link to="/" className="flex items-center gap-4 py-5 px-8 rounded-md bg-green-400 cursor-pointer transition duration-300 hover:brightness-75 active:scale-95">
                        <ShoppingCart size={28} className="stroke-3" />
                        <span className="font-bold text-lg md:text-xl">Continuar Comprando</span>
                    </Link>
                </div>
            )}
        </>
    )
}