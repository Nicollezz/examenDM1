import React, { useContext, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Image,
    ScrollView,
    StyleSheet,
    Alert
} from "react-native";

import type { DrawerScreenProps } from "@react-navigation/drawer";
import { ProductoContext } from "../Context/ProductoContext";
import { Producto } from "../Modelos/Producto";
import type { DrawerParamList } from "./NavegacionDrawer";

type DetalleItemsProps = DrawerScreenProps<DrawerParamList, "DetalleItems">;

export default function DetalleItems({ navigation }: DetalleItemsProps) {
    const {
        productos,
        itemSeleccionado,
        setItemSeleccionado,
        listarProductos,
        eliminarProducto
    } = useContext(ProductoContext);

    useEffect(() => {
        listarProductos();
    }, []);

    const manejarEliminar = async (): Promise<void> => {
        if (!itemSeleccionado?.id) return;

        try {
            await eliminarProducto(itemSeleccionado.id);
            Alert.alert("Listo", "Producto eliminado");
        } catch {
            Alert.alert("Error", "No se pudo eliminar el producto");
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.contenedor}>
            <TouchableOpacity
                style={styles.btnVolver}
                onPress={() => navigation.navigate("Formulario")}
            >
                <Text style={styles.textoBlanco}>Volver al Formulario</Text>
            </TouchableOpacity>

            <View style={styles.tabla}>
                <Text style={styles.tituloTabla}>Item</Text>

                <View style={styles.filaEncabezado}>
                    <Text style={[styles.celda, styles.negrita]}>Nombre</Text>
                    <Text style={[styles.celda, styles.negrita]}>Precio</Text>
                    <Text style={[styles.celdaAccion, styles.negrita]}>Descripcion</Text>
                </View>

                {productos.map((item: Producto, index: number) => (
                    <View key={item.id ?? index} style={styles.fila}>
                        <Text style={styles.celda}>{item.nombre}</Text>
                        <Text style={styles.celda}>Lps. {item.precio}</Text>
                        <View style={styles.celdaAccion}>
                            <TouchableOpacity
                                style={styles.btnVer}
                                onPress={() => setItemSeleccionado(item)}
                            >
                                <Text style={styles.textoBlanco}>Ver</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </View>

            <View style={styles.seccionDetalle}>
                <Text style={styles.tituloDetalle}>Detalle</Text>
               

                {itemSeleccionado ? (
                    <View style={styles.tarjetaDetalle}>
                        <Text>Nombre: {itemSeleccionado.nombre}</Text>
                        <Text>Descripcion: {itemSeleccionado.descripcion}</Text>
                        <Text>Estado: {itemSeleccionado.estado}</Text>
                        <Text>Categoria: {itemSeleccionado.categoria}</Text>
                        <Text>Precio: Lps. {itemSeleccionado.precio}</Text>

                        {itemSeleccionado.urlFotografia ? (
                            <Image
                                source={{ uri: itemSeleccionado.urlFotografia }}
                                style={styles.imagenDetalle}
                            />
                        ) : (
                            <Text style={styles.sinFoto}>Sin fotografia</Text>
                        )}

                        <TouchableOpacity style={styles.btnEliminar} onPress={manejarEliminar}>
                            <Text style={styles.textoBlanco}>Eliminar</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <Text style={styles.textoVacio}>Presiona "ver" para más detalles.</Text>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        padding: 16,
        gap: 14,
        backgroundColor: "#F5EFE6"
    },
    btnVolver: {
        backgroundColor: "#2F4156",
        padding: 10,
        borderRadius: 6,
        alignItems: "center"
    },
    tabla: {
        borderWidth: 1,
        borderColor: "#567C8D",
        borderRadius: 8,
        overflow: "hidden",
        backgroundColor: "#FFFFFF"
    },
    tituloTabla: {
        textAlign: "center",
        fontWeight: "bold",
        padding: 10,
        backgroundColor: "#2F4156",
        color: "#FFFFFF",
        borderBottomWidth: 1,
        borderColor: "#567C8D"
    },
    filaEncabezado: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderColor: "#567C8D",
        backgroundColor: "#C8D9E6"
    },
    fila: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderColor: "#C8D9E6",
        alignItems: "center",
        backgroundColor: "#FFFFFF"
    },
    celda: {
        flex: 1,
        padding: 8,
        borderRightWidth: 1,
        borderColor: "#C8D9E6",
        color: "#2F4156"
    },
    celdaAccion: {
        width: 90,
        padding: 6,
        alignItems: "center",
        justifyContent: "center"
    },
    negrita: {
        fontWeight: "bold",
        color: "#2F4156"
    },
    btnVer: {
        backgroundColor: "#567C8D",
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 5
    },
    seccionDetalle: {
        marginTop: 6,
        gap: 6
    },
    tituloDetalle: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#2F4156"
    },
    subtituloDetalle: {
        fontSize: 15,
        color: "#567C8D"
    },
    tarjetaDetalle: {
        borderWidth: 1,
        borderColor: "#567C8D",
        borderRadius: 8,
        padding: 12,
        backgroundColor: "#FFFFFF",
        gap: 6
    },
    imagenDetalle: {
        width: 130,
        height: 130,
        resizeMode: "cover",
        alignSelf: "center",
        marginVertical: 8,
        borderRadius: 6
    },
    sinFoto: {
        textAlign: "center",
        color: "#567C8D",
        marginVertical: 10
    },
    btnEliminar: {
        backgroundColor: "#dc2626",
        padding: 10,
        borderRadius: 6,
        alignItems: "center",
        marginTop: 8
    },
    textoVacio: {
        color: "#567C8D",
        marginTop: 6
    },
    textoBlanco: {
        color: "#FFFFFF",
        fontWeight: "bold"
    }
});