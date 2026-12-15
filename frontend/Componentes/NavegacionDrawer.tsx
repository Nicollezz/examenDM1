import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";
import Formulario from "./Formulario";
import DetalleItems from "./DetalleItems";
import type { Producto } from "../Modelos/Producto";

export type DrawerParamList = {
    Formulario: undefined;
    DetalleItems: { item?: Producto } | undefined;
};

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function NavegacionDrawer() {
    return (
        <NavigationContainer>
            <Drawer.Navigator
                initialRouteName="Formulario"
                screenOptions={{
                    
    headerStyle: { backgroundColor: "#2F4156" },
    headerTintColor: "#FFFFFF",
    drawerActiveTintColor: "#2F4156",
    drawerInactiveTintColor: "#567C8D",
    drawerActiveBackgroundColor: "#C8D9E6",
    drawerStyle: { backgroundColor: "#F5EFE6" },
}}
            >
                <Drawer.Screen
                    name="Formulario"
                    component={Formulario}
                    options={{ title: "Formulario de Productos" }}
                />
                <Drawer.Screen
                    name="DetalleItems"
                    component={DetalleItems}
                    options={{ title: "Detalle de Items" }}
                />
            </Drawer.Navigator>
        </NavigationContainer>
    );
}