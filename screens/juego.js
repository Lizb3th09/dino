import React, { useRef, useState } from 'react';
import { View, Text, Image, TouchableWithoutFeedback, Animated, Modal, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../styles';

// ======== Declaramos rondas y cartas ========
const ciclos = [
  [
    { id: 1, img: require('../assets/Dimetrodon.jpg'), texto: 'Dimetrodon', info: 'Reptil sinápsido del Pérmico', esDino: false },
    { id: 2, img: require('../assets/pliosaurioo.jpg'), texto: 'Pliosaurio', info: 'Reptil marino carnívoro', esDino: false },
    { id: 3, img: require('../assets/Pterosaurio.jpg'), texto: 'Pterosaurio', info: 'Reptil volador', esDino: false },
    { id: 4, img: require('../assets/Tyrannosaurus.jpg'), texto: 'Tyrannosaurus Rex', info: 'Uno de los dinosaurios carnívoros más grandes', esDino: true },
  ],
  [
    { id: 1, img: require('../assets/megalodon.jpg'), texto: 'Megalodon', info: 'Tiburón gigante prehistórico', esDino: false },
    { id: 2, img: require('../assets/Triceratops.jpg'), texto: 'Triceratops', info: 'Dinosaurio herbívoro con tres cuernos', esDino: true },
    { id: 3, img: require('../assets/Quetzalcoatlus.jpg'), texto: 'Quetzalcoatlus', info: 'Reptil volador gigante', esDino: false },
    { id: 4, img: require('../assets/Archelon.jpg'), texto: 'Archelon', info: 'Tortuga marina gigante del Cretácico', esDino: false },
  ],
  [
    { id: 1, img: require('../assets/velociraptor.jpg'), texto: 'Velociraptor', info: 'Dinosaurio carnívoro ágil y veloz', esDino: true },
    { id: 2, img: require('../assets/Ichthyosaur.jpg'), texto: 'Ichthyosaur', info: 'Reptil marino parecido a un delfín', esDino: false },
    { id: 3, img: require('../assets/elasmosaurus.jpg'), texto: 'Elasmosaurus', info: 'Reptil marino de cuello largo', esDino: false },
    { id: 4, img: require('../assets/Liopleurodon.jpg'), texto: 'Liopleurodon', info: 'Depredador marino poderoso', esDino: false },
  ],
  [
    { id: 1, img: require('../assets/Titanoboa.jpg'), texto: 'Titanoboa', info: 'Serpiente gigante del Paleoceno', esDino: false },
    { id: 2, img: require('../assets/Sarcosuchus.jpg'), texto: 'Sarcosuchus', info: 'Cocodrilo gigante del Cretácico', esDino: false },
    { id: 3, img: require('../assets/Brachiosaurus.jpg'), texto: 'Brachiosaurus', info: 'Dinosaurio herbívoro de cuello largo', esDino: true },
    { id: 4, img: require('../assets/Dunkleosteus.jpg'), texto: 'Dunkleosteus', info: 'Pez acorazado de la era Devónica', esDino: false },
  ],
];

// Componentes del juego 
export default function Juego() {
  const [cicloActual, setCicloActual] = useState(0);
  const [errores, setErrores] = useState(0);
  const [aciertos, setAciertos] = useState(0);
  const [bloqueado, setBloqueado] = useState(false);
  const [tarjetaSeleccionada, setTarjetaSeleccionada] = useState(null);

  const [mensajeVisible, setMensajeVisible] = useState(false);
  const [mensajeTitulo, setMensajeTitulo] = useState('');
  const [mensajeTexto, setMensajeTexto] = useState('');
  const [mensajeColor, setMensajeColor] = useState('black');

  const navigation = useNavigation();

  // Función de selección 
  const manejarSeleccion = (tarjeta) => {
    if (bloqueado) return;

    setBloqueado(true);
    setTarjetaSeleccionada(tarjeta);

    if (tarjeta.esDino) {
      setMensajeTitulo('✅ Muy bien');
      setMensajeTexto(`${tarjeta.texto}`);
      setMensajeColor('green');
      setAciertos(prev => prev + 1);
    } else {
      setMensajeTitulo('❌ Eso no es un dinosaurio');
      setMensajeTexto(`Eso es un ${tarjeta.texto}`);
      setMensajeColor('red');
      setErrores(prev => prev + 1);
    }

    setMensajeVisible(true);
  };

  // Función continuar 
  const continuar = () => {
    setMensajeVisible(false);

    if (tarjetaSeleccionada?.animacion) {
      Animated.spring(tarjetaSeleccionada.animacion, { toValue: 0, useNativeDriver: true }).start(() => {
        setBloqueado(false);
        setTarjetaSeleccionada(null);

        if (mensajeColor === 'green') {
          if (cicloActual < ciclos.length - 1) {
            setCicloActual(prev => prev + 1);
          } else {
            navigation.navigate('Resultados', { aciertos, errores });
          }
        }
      });
    } else {
      setBloqueado(false);
    }
  };

  //  Render principal 
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Ronda {cicloActual + 1} de {ciclos.length}</Text>
      <Text style={styles.text}>¿Cuál es un dinosaurio?</Text>

      <View style={styles.tarjetasContainer}>
        {ciclos[cicloActual].map((tarjeta) => (
          <Tarjeta
            key={tarjeta.id}
            tarjeta={tarjeta}
            onVoltear={() => manejarSeleccion(tarjeta)}
            bloqueado={bloqueado}
          />
        ))}
      </View>

      {/* Modal */}
      <Modal visible={mensajeVisible} transparent animationType="fade">
        <View style={styles.modalFondo}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitulo(mensajeColor)}>{mensajeTitulo}</Text>
            <Text style={styles.modalTexto}>{mensajeTexto}</Text>
            <TouchableOpacity onPress={continuar} style={styles.modalBoton(mensajeColor)}>
              <Text style={styles.modalBotonTexto}>Continuar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

//  Componente Tarjeta 
function Tarjeta({ tarjeta, onVoltear, bloqueado }) {
  const [volteada, setVolteada] = useState(false);
  const animacion = useRef(new Animated.Value(0)).current;
  tarjeta.animacion = animacion;

  const rotacion = animacion.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const girar = () => {
    if (bloqueado) return;
    setVolteada(true);
    onVoltear();
    Animated.spring(animacion, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <TouchableWithoutFeedback onPress={girar}>
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View
          style={[
            styles.tarjeta,
            { transform: [{ perspective: 1000 }, { rotateY: rotacion }], position: 'absolute' },
          ]}
        >
          <Image source={tarjeta.img} style={styles.imagenTarjeta} />
        </Animated.View>

        <Animated.View
          style={[
            styles.tarjeta,
            {
              transform: [
                { perspective: 1000 },
                { rotateY: animacion.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] }) },
              ],
            },
          ]}
        >
          <View style={styles.ladoTexto}>
            <Text style={styles.textoTarjeta}>{tarjeta.texto}</Text>
            <Text style={{ textAlign: 'center', marginTop: 5 }}>{tarjeta.info}</Text>
          </View>
        </Animated.View>
      </View>
    </TouchableWithoutFeedback>
  );
}
