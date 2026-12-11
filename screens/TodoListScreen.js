
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList
} from 'react-native';

const TodoItem = ({ item, onDelete, onDone }) => (
  <View style={styles.itemContainer}>
    <Text style={[styles.itemText, item.done && styles.completedText]}>
      {item.done ? '✔️ ' : '📝 '}{item.text}
    </Text>

    <TouchableOpacity
      style={styles.doneButton}
      onPress={() => onDone(item.id)}
    >
      <Text style={styles.buttonText}>
        {item.done ? 'Undo' : 'Done'}
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => onDelete(item.id)}
    >
      <Text style={styles.buttonText}>Delete</Text>
    </TouchableOpacity>
  </View>
);

const TodoInput = ({ text, onChangeText, onAdd }) => (
  <View style={styles.inputContainer}>
    <TextInput
      style={styles.input}
      placeholder="Write a task..."
      value={text}
      onChangeText={onChangeText}
    />

    <TouchableOpacity style={styles.addButton} onPress={onAdd}>
      <Text style={styles.addButtonText}>Add</Text>
    </TouchableOpacity>
  </View>
);

export default function TodoListScreen({ onLogout }) {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState('');

  const handleAddTodo = () => {
    if (!inputText.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now().toString(),
        text: inputText.trim(),
        done: false
      }
    ]);

    setInputText('');
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleDoneTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📋 My Todolist</Text>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={onLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <TodoInput
        text={inputText}
        onChangeText={setInputText}
        onAdd={handleAddTodo}
      />

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onDelete={handleDeleteTodo}
            onDone={handleDoneTodo}
          />
        )}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 40,
    paddingHorizontal: 20
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333'
  },
  logoutButton: {
    backgroundColor: '#E53935',
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 8
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    marginRight: 10,
    fontSize: 16
  },
  addButton: {
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    paddingHorizontal: 15,
    borderRadius: 8
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
    gap: 6
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#333'
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999'
  },
  doneButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 5
  },
  deleteButton: {
    backgroundColor: '#ff5252',
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 5
  },
  buttonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold'
  },
  list: {
    marginTop: 10
  }
});
