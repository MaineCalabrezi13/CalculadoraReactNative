import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Provider as PaperProvider } from 'react-native-paper';

export default function App() {
  const [display, setDisplay] = useState('');

  const handlePress = (value) => {
    setDisplay(display + value);
  };

  const calcular = () => {
    try {
      const resultado = eval(display);
      setDisplay(String(resultado));
    } catch {
      setDisplay('Erro');
    }
  };

  const limpar = () => {
    setDisplay('');
  };

  return (
    <PaperProvider>
      <View style={styles.container}>

        <View style={styles.display}>
          <Text style={styles.displayText}>
            {display || "0"}
          </Text>
        </View>

        <View style={styles.row}>
          <Button style={styles.btn} onPress={() => handlePress('7')}>7</Button>
          <Button style={styles.btn} onPress={() => handlePress('8')}>8</Button>
          <Button style={styles.btn} onPress={() => handlePress('9')}>9</Button>
          <Button style={styles.btnOp} onPress={() => handlePress('/')}>÷</Button>
        </View>

        <View style={styles.row}>
          <Button style={styles.btn} onPress={() => handlePress('4')}>4</Button>
          <Button style={styles.btn} onPress={() => handlePress('5')}>5</Button>
          <Button style={styles.btn} onPress={() => handlePress('6')}>6</Button>
          <Button style={styles.btnOp} onPress={() => handlePress('*')}>×</Button>
        </View>

        <View style={styles.row}>
          <Button style={styles.btn} onPress={() => handlePress('1')}>1</Button>
          <Button style={styles.btn} onPress={() => handlePress('2')}>2</Button>
          <Button style={styles.btn} onPress={() => handlePress('3')}>3</Button>
          <Button style={styles.btnOp} onPress={() => handlePress('-')}>-</Button>
        </View>

        <View style={styles.row}>
          <Button style={styles.btn} onPress={() => handlePress('0')}>0</Button>
          <Button style={styles.btn} onPress={() => handlePress('.')}>.</Button>
          <Button style={styles.btn} onPress={limpar}>C</Button>
          <Button style={styles.btnOp} onPress={() => handlePress('+')}>+</Button>
        </View>

        <View style={styles.row}>
          <Button style={styles.btnOp} onPress={calcular}>=</Button>
        </View>

      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 10,
    backgroundColor: '#000',
  },
  display: {
    marginBottom: 20,
    padding: 20,
    alignItems: 'flex-end',
  },
  displayText: {
    fontSize: 40,
    color: '#ffffff',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  btn: {
    flex: 1,
    margin: 5,
    backgroundColor: '#333',
    borderRadius: 50,
  },


  btnOp: {
    flex: 1,
    margin: 5,
    backgroundColor: '#ff9500',
    borderRadius: 50,
  },
});