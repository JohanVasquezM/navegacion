import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TodoContext } from '../context/TodoContext';

const TodoDetailScreen = ({ route }: any) => {
  const { id } = route.params;
  const { todos } = useContext(TodoContext);
  const todo = todos.find((t) => t.id === id);

  if (!todo) return <Text>Tarea no encontrada</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{todo.title}</Text>
      <Text>{todo.description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
});

export default TodoDetailScreen;