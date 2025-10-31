import React from 'react';
import { View, Text, Button } from 'react-native';
import { styles } from '../styles';

export default function Inicio({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>DINO - APP</Text>
      <Button
        title="Iniciar juego"
        onPress={() => navigation.navigate('Juego')}
        color="#121f1fff"
      />
    </View>
  );
}
