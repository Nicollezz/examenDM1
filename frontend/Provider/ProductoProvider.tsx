import React, { ReactNode, useState } from "react";
import api from "../service/Api";
import { Producto } from "../Modelos/Producto";
import { ProductoContext, Pantalla } from "../Context/ProductoContext";

interface ProductoProviderProps {
    children: ReactNode;
}

export const ProductoProvider = ({ children }: ProductoProviderProps) => {
    const [productos, setProductos] = useState<Producto[]>([]);
    const [itemSeleccionado, setItemSeleccionado] = useState<Producto | null>(null);
    const [pantalla, setPantalla] = useState<Pantalla>("formulario");

    const listarProductos = async (): Promise<void> => {
        try {
            const resp = await api.get<Producto[]>("/productos");
            setProductos(resp.data);
        } catch {
            setProductos([]);
        }
    };

    const guardarProducto = async (producto: Producto): Promise<void> => {
        await api.post("/productos", producto);
        await listarProductos();
    };

    const eliminarProducto = async (id: number): Promise<void> => {
        await api.delete(`/items/${id}`);
        setItemSeleccionado(null);
        await listarProductos();
        setPantalla("listado");
    };

    return (
        <ProductoContext.Provider
            value={{
                productos,
                itemSeleccionado,
                setItemSeleccionado,
                pantalla,
                setPantalla,
                listarProductos,
                guardarProducto,
                eliminarProducto,
            }}
        >
            {children}
        </ProductoContext.Provider>
    );
};