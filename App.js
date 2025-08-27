import { Button, StyleSheet, Text, View, TextInput, ScrollView } from 'react-native';
import React, { useState } from 'react';
import styles from './styles/styles';

export default function App() {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {
    const numAmount = parseFloat(amount);
    if (title.trim() !== '' && !isNaN(numAmount) && numAmount > 0) {
      setExpenses([...expenses, { title, amount: numAmount, paid: false }]);
      setTitle('');
      setAmount('');
    }
  };

  const markAsPaid = (index) => {
    setExpenses(expenses.map((exp, i) =>
      i === index ? { ...exp, paid: true } : exp
    ));
  };

  const total = expenses
    .filter(exp => !exp.paid)
    .reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Control de Gastos</Text>
      
      <TextInput
        style={styles.input}
        placeholder='Gasto'
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={styles.input}
        placeholder='Precio'
        value={amount}
        onChangeText={setAmount}
        keyboardType='numeric'
      />
      
      <View style={styles.button}>
        <Button title="Agregar" onPress={addExpense} color="#3182CE" />
      </View>

      <ScrollView style={styles.list}>
        {expenses.map((exp, index) => (
          <View key={index} style={styles.task}>
            <Text style={[styles.delete, exp.paid && styles.paid]}>
              {exp.title} - ${exp.amount.toFixed(2)} {exp.paid ? '(Pagado)' : ''}
            </Text>
            {!exp.paid && (
              <Button title="Pagado" onPress={() => markAsPaid(index)} color="#38A169" />
            )}
          </View>
        ))}
      </ScrollView>
      <Text style={styles.total}>Total pendiente: ${total.toFixed(2)}</Text>
    </View>
  );
}
