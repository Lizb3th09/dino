import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Inicio from './screens/inicio';
import Juego from './screens/juego';
import Resultados from './screens/resultados';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={Inicio} />
        <Stack.Screen name="Juego" component={Juego} />
        <Stack.Screen name="Resultados" component={Resultados} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
