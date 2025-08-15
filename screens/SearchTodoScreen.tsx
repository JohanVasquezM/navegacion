import React, { useState, useContext } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { TodoContext } from '../context/TodoContext';

const SearchTodoScreen = () => {
  const { todos } = useContext(TodoContext);
  const [id, setId] = useState('');
  const [todo, setTodo] = useState<any>(null);

  const handleSearch = () => {
    const numericId = parseInt(id);
    if (!isNaN(numericId)) {
      const found = todos.find((t) => t.id === numericId);
      setTodo(found || null);
    } else {
      setTodo(null);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Ingrese el ID de la tarea"
        style={styles.input}
        value={id}
        onChangeText={setId}
        keyboardType="numeric"
      />
      <Button title="Buscar" onPress={handleSearch} />
      {todo ? (
        <View style={styles.result}>
          <Text style={styles.title}>Título: {todo.title}</Text>
          {todo.description && <Text>Descripción: {todo.description}</Text>}
        </View>
      ) : (
        id && <Text style={styles.notFound}>Tarea no encontrada</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 5 },
  result: { marginTop: 20, padding: 15, backgroundColor: '#eee', borderRadius: 5 },
  title: { fontWeight: 'bold', marginBottom: 5 },
  notFound: { marginTop: 20, color: 'red' },
});

export default SearchTodoScreen;