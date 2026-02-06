import { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import Todo from "./components/Todo";

export default function App() {
  const [newTodo, setNewTodo] = useState('');
  const [todos, setTodos] = useState([]);

 function handleInputChange(text) {
    setNewTodo({todo: text, id: Math.random().toString()});
  }

  function handleAddTodo() {
    setTodos(todos => [
      ...todos, 
      newTodo
    ]);
  }

   function handleDeleteTodo(id) {
    setTodos(ts => ts.filter(t => t.id !== id));
  }

  return <View>
    <View style={styles.inputContainer}>
      <TextInput onChangeText={handleInputChange} 
      style={styles.inputStyle}/>
      <Button onPress={handleAddTodo} title="ADD TODO"/>
    </View>
    <ScrollView>
      <View style={styles.todoContainer}>
          {todos.map(todo => <Todo onDelete={handleDeleteTodo} key={todo.id} todo={todo} /> )}
      </View>
    </ScrollView>
  </View>
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    marginTop: 50

  },
  inputStyle: {
    flex: 1,
    borderWidth: 2,
    fontSize: 25
  },
  todoContainer: {
    // width: '80%',
    gap: 15,
    alignItems: 'center',
    paddingTop: 20
  },
});
