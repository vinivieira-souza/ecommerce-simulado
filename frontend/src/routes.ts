import type { RouteObject } from "react-router";
import { Home } from "./pages/home";
import { Cart } from "./pages/carrinho";
import { ProductDetails } from "./pages/produto";
import { DefaultLayout } from "./layouts/defaultLayout";
import { productService } from "./services/productService";
import { IntegrationTest } from "./pages/test";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: DefaultLayout, 
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "carrinho",
        Component: Cart,
      },
      {
        path: "product/:id",
        Component: ProductDetails,
        loader: async ({ params }) => {
          if (!params.id) throw new Error("ID não encontrado!");
          return productService.getProductByID(params.id);
        },
      },
      {
        path: "teste",
        Component: IntegrationTest,
      },
    ],
  },
];