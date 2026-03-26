import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {

  var [c, setC] = useState('');
  var [f, setF] = useState('');

  function calcularTemperatura (){
    f = String((9 * parseFloat(c) + 160)/5);
    parseFloat(f) < 100 ? Alert.alert('O professor é muito bonzinho! Pois a temperatura está: ' + f) :
    parseFloat(f) < 150 ? Alert.alert('O professor está suportando vocês! afinal a temperatura está: ' + f) :
    Alert.alert('A temperatura subiu entre vocês! Cuidado, pois ela está: ' + f);
  }


  return (
    <View style={styles.container}>
      <Text>Aplicativo de Temperatura!</Text>
      <Text>O clima entre os alunos e professores estão altos</Text>

      <TextInput
        placeholder='Digite uma temperatura'
        keyboardType='numeric'
        onChangeText={(c) => setC(c)}
      />
      <TouchableOpacity onPress={calcularTemperatura}>
        <Text>Calcule e temperatura entre os professores e os alunos</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
