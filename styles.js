import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

  //  Estilos generales 
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffffc7',
  },

  text: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000aa',
    marginBottom: 20,
  },

  // Estilos de tarjetas
  tarjetasContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },

  tarjeta: {
    width: 150,
    height: 200,
    margin: 10,
    backgroundColor: '#000000ff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
  },

  imagenTarjeta: {
    width: '140%',
    height: '100%',
    borderRadius: 10,
    resizeMode: 'contain',
  },

  ladoTexto: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },

  textoTarjeta: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
  },


  //  Modal de mensaje 
  modalFondo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 50,
  },

  modalCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 15,
    width: '85%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  modalTitulo: (color) => ({
    fontSize: 20,
    fontWeight: 'bold',
    color: color,
  }),

  modalTexto: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },

  modalBoton: (color) => ({
    backgroundColor: color,
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginTop: 12,
  }),

  modalBotonTexto: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },


  //  Estilos Resultados 
resultadosContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#f0f0f5',
},

resultadosCard: {
  backgroundColor: '#fff',
  padding: 30,
  borderRadius: 20,
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 4,
  elevation: 5,
  width: '85%',
},

tituloFinal: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#000',
  marginBottom: 15,
  textAlign: 'center',
},

textoResultado: {
  fontSize: 18,
  color: '#000',
  marginVertical: 5,
},

mensajeFinal: {
  fontSize: 18,
  marginVertical: 10,
  fontWeight: 'bold',
  textAlign: 'center',
},

botonJugar: {
  backgroundColor: '#4CAF50',
  paddingVertical: 12,
  paddingHorizontal: 25,
  borderRadius: 10,
  marginTop: 15,
  width: '80%',
},

botonInicio: {
  backgroundColor: '#2196F3',
  paddingVertical: 12,
  paddingHorizontal: 25,
  borderRadius: 10,
  marginTop: 10,
  width: '80%',
},

textoBoton: {
  color: '#fff',
  fontSize: 16,
  textAlign: 'center',
},

});
