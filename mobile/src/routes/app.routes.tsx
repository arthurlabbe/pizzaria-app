import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import Dashboard from "../pages/Dashboard";
import FinishOrder from "../pages/FinishOrder";
import Order from "../pages/Order/index";

export type StackParamsList = {
  Dashboard: undefined;
  Order: {
    number: number | string;
    order_id: string;
  };
  FinishOrder: { number: number | string; order_id: string };
};

const Stack = createNativeStackNavigator<StackParamsList>();

function AppRoutes() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Dashboard"
        component={Dashboard}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Order"
        component={Order}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="FinishOrder"
        component={FinishOrder}
        options={{
          title: "Finalizando o pedido",
          headerStyle: {
            backgroundColor: "#e7c67f",
          },
          headerTintColor: "#683213",
        }}
      />
    </Stack.Navigator>
  );
}

export default AppRoutes;
