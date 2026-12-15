export interface Producto {
    id?: number;
    nombre: string;
    descripcion: string;
    precio: number | string;
    estado: 'Disponible' | 'No disponible' | string;
    categoria: string;
    urlFotografia: string;
}