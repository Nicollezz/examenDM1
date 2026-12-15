import React, { useContext, useState } from "react";
import {
    View, Text, TextInput, TouchableOpacity, Image, ScrollView, StyleSheet,
    Alert
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import type { DrawerNavigationProp } from "@react-navigation/drawer";
import { ProductoContext } from "../Context/ProductoContext";
import type { DrawerParamList } from "./NavegacionDrawer";

const estados = ["Disponible", "No disponible"];
const categorias = ["Tecnologia", "Hogar", "Ropa", "Alimentos" , "Calzado"];

type FormularioNavProp = DrawerNavigationProp<DrawerParamList, "Formulario">;

export default function Formulario() {
    const { guardarProducto, listarProductos } = useContext(ProductoContext);
    const navigation = useNavigation<FormularioNavProp>();

    const [nombre, setNombre] = useState<string>("");
    const [descripcion, setDescripcion] = useState<string>("");
    const [estado, setEstado] = useState<string>("Disponible");
    const [categoria, setCategoria] = useState<string>("Tecnologia");
    const [precio, setPrecio] = useState<string>("");
    const [urlFotografia, setUrlFotografia] = useState<string>("");

    const manejarGuardar = async (): Promise<void> => {
        if (!nombre.trim() || !descripcion.trim() || !precio.trim()) {
            Alert.alert("Aviso", "Completa nombre, descripcion y precio");
            return;
        }

        try {
            await guardarProducto({
                nombre,
                descripcion,
                estado,
                categoria,
                precio: Number(precio),
                urlFotografia
            });

            setNombre("");
            setDescripcion("");
            setPrecio("");
            setUrlFotografia("");
            Alert.alert("Listo", "Producto guardado");
        } catch (error: any) {
            Alert.alert("Error", error?.response?.data?.message || error?.message || "No se pudo guardar");
        }
    };

    const irADetalleItems = async (): Promise<void> => {
        await listarProductos();
        navigation.navigate("DetalleItems");
    };

    return (
        <ScrollView contentContainerStyle={styles.contenedor}>
            <TextInput
                style={styles.input}
                placeholder="Nombre"
                value={nombre}
                onChangeText={setNombre}
            />

            <TextInput
                style={styles.input}
                placeholder="Descripcion"
                value={descripcion}
                onChangeText={setDescripcion}
            />

            <Text style={styles.etiqueta}>Estado</Text>
            <View style={styles.filaOpciones}>
                {estados.map((item) => (
                    <TouchableOpacity
                        key={item}
                        style={[styles.opcion, estado === item && styles.opcionActiva]}
                        onPress={() => setEstado(item)}
                    >
                        <Text style={estado === item ? styles.textoBlanco : styles.textoOscuro}>
                            {item}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.etiqueta}>Categoria</Text>
            <View style={styles.filaOpciones}>
                {categorias.map((cat) => (
                    <TouchableOpacity
                        key={cat}
                        style={[styles.opcion, categoria === cat && styles.opcionActiva]}
                        onPress={() => setCategoria(cat)}
                    >
                        <Text style={categoria === cat ? styles.textoBlanco : styles.textoOscuro}>
                            {cat}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <TextInput
                style={styles.input}
                placeholder="Precio"
                keyboardType="numeric"
                value={precio}
                onChangeText={setPrecio}
            />

            <TextInput
                style={styles.input}
                placeholder="URL Fotografia (opcional)"
                value={urlFotografia}
                onChangeText={setUrlFotografia}
            />

            <View style={styles.cajaImagen}>
                {urlFotografia.trim() ? (
                    <Image source={{ uri: urlFotografia }} style={styles.imagen} />
                ) : (
                    <Text style={styles.textoImagen}>Fotografia Item</Text>
                )}
            </View>

            <TouchableOpacity style={styles.btnGuardar} onPress={manejarGuardar}>
                <Text style={styles.textoBlanco}>Guardar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnDetalle} onPress={irADetalleItems}>
                <Text style={styles.textoBlanco}>Detalle Items</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        padding: 16,
        gap: 10,
        backgroundColor: "#F5EFE6"
    },
    input: {
        borderWidth: 1,
        borderColor: "#567C8D",
        borderRadius: 6,
        padding: 10,
        backgroundColor: "#FFFFFF",
        color: "#2F4156"
    },
    etiqueta: {
        fontWeight: "bold",
        marginTop: 4,
        color: "#2F4156"
    },
    filaOpciones: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8
    },
    opcion: {
        borderWidth: 1,
        borderColor: "#567C8D",
        borderRadius: 6,
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: "#FFFFFF"
    },
    opcionActiva: {
        backgroundColor: "#2F4156",
        borderColor: "#2F4156"
    },
    textoOscuro: {
        color: "#2F4156"
    },
    textoBlanco: {
        color: "#FFFFFF",
        fontWeight: "bold"
    },
    cajaImagen: {
        height: 130,
        borderWidth: 1,
        borderColor: "#567C8D",
        borderRadius: 6,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF"
    },
    imagen: {
        width: 120,
        height: 120,
        resizeMode: "cover",
        borderRadius: 6
    },
    textoImagen: {
        color: "#567C8D",
        fontWeight: "600"
    },
    btnGuardar: {
        backgroundColor: "#2F4156",
        padding: 12,
        borderRadius: 6,
        alignItems: "center",
        marginTop: 6
    },
    btnDetalle: {
        backgroundColor: "#567C8D",
        padding: 12,
        borderRadius: 6,
        alignItems: "center"
    }
});