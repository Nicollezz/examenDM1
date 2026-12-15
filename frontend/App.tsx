import React from "react";
import { ProductoProvider } from "./Provider/ProductoProvider";
import NavegacionDrawer from "./Componentes/NavegacionDrawer";

export default function App() {
    return (
        <ProductoProvider>
            <NavegacionDrawer />
        </ProductoProvider>
    );
}