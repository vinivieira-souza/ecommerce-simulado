import { Outlet } from "react-router";
import { NavBar } from "../components/navbar";
import { Footer } from "../components/footer";
import { useProductStore } from "../store/useProductStore";
import { useEffect } from "react";

export function DefaultLayout() {

    useEffect(() => {
        const fetchProducts = useProductStore.getState().fetchProducts;
        fetchProducts();
    }, []);

    return (
        <div className="flex flex-col min-h-screen">
            <NavBar />

            <main className="grow">
                <Outlet />
            </main>
            
            <Footer />
        </div>
    )
}