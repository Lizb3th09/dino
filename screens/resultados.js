import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { styles } from '../styles';

export default function Resultados() {
  const navigation = useNavigation();
  const route = useRoute();
  const { aciertos, errores } = route.params;

  const total = aciertos + errores;
  const porcentaje = total > 0 ? (aciertos / total) * 100 : 0;

  let mensaje = '';
  let color = '';

  if (porcentaje >= 75) {
    mensaje = 'Excelente, tu conocimiento de dinosaurios es muy bueno 🦖';
    color = 'green';
  } else if (porcentaje >= 50) {
    mensaje = '¡Vas bien! Pero aún puedes mejorar';
    color = 'orange';
  } else {
    mensaje = '😅 Necesitas aprender más, volvamos a jugar';
    color = 'red';
  }

  return (
    <View style={styles.resultadosContainer}>
      <View style={styles.resultadosCard}>
        <Text style={styles.tituloFinal}>🎮 Juego Finalizado 🎮</Text>
        <Text style={styles.textoResultado}>Tus aciertos: {aciertos}</Text>
        <Text style={styles.textoResultado}>Tus errores: {errores}</Text>
        <Text style={[styles.mensajeFinal, { color: color }]}>
          {mensaje}
        </Text>

        <TouchableOpacity
          style={styles.botonJugar}
          onPress={() => navigation.navigate('Juego')}
        >
          <Text style={styles.textoBoton}>Jugar de nuevo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botonInicio}
          onPress={() => navigation.navigate('Inicio')}
        >
          <Text style={styles.textoBoton}>Regresar al inicio</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
