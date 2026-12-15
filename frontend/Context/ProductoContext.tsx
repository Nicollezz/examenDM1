import { createContext } from "react";
import { Producto } from "../Modelos/Producto";

export type Pantalla = "formulario" | "listado";

export interface ProductoContextValue {
    productos: Producto[];
    itemSeleccionado: Producto | null;
    setItemSeleccionado: (item: Producto | null) => void;
    pantalla: Pantalla;
    setPantalla: (pantalla: Pantalla) => void;
    listarProductos: () => Promise<void>;
    guardarProducto: (producto: Producto) => Promise<void>;
    eliminarProducto: (id: number) => Promise<void>;
}

export const ProductoContext = createContext<ProductoContextValue>({
    productos: [],
    itemSeleccionado: null,
    setItemSeleccionado: () => {},
    pantalla: "formulario",
    setPantalla: () => {},
    listarProductos: async () => {},
    guardarProducto: async () => {},
    eliminarProducto: async () => {},
});