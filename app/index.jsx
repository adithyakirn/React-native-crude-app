import { View, Text, StyleSheet, TextInput, Pressable, FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { data } from "@/data/todos"

export default function Index() {
  const [todos, setTodos] = useState(data.sort((a, b) => b.id - a.id))
  const [text, setText] = useState('')

  const addToDo = () => {
    if (text.trim()) {
      const newId = todos.length > 0 ? todos[0].id + 1 : 1;
      setTodos([{ id: newId, title: text, completed: false }, ...todos])
      setText('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  const removeTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const renderItem = ({ item }) => {
    return (
      <View style={style.todoItem}>
        <Text style={[style.todoText, item.completed && style.completedText]}
          onPress={() => toggleTodo(item.id)}
        >
          {item.title}
        </Text>
        <Pressable onPress={() => removeTodo(item.id)}>
          <MaterialIcons style={style.deleteButton} name="delete" size={24} color="black" />
        </Pressable>
      </View>
    );
  }
  return (
    <SafeAreaView style={style.container}>
      <View style={style.inputContainer}>
        <TextInput style={style.input}
          placeholder='Add a new todo'
          placeholderTextColor="grey"
          value={text}
          onChangeText={setText} />
        <Pressable onPress={addToDo} style={style.addButton} >
          <Text style={style.addButtonText} >Add</Text>
        </Pressable>
      </View>
      <FlatList data={todos}
        renderItem={renderItem}
        keyExtractor={todo => todo.id}
        contentContainerStyle={{ flexGrow: 1 }}
        style={style.todotext}
      >
      </FlatList>
    </SafeAreaView>
  )

}
const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignContent: "center",
    width: "100%",
    backgroundColor: 'black'
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    padding: 10,
    width: "100%",
    maxWidth: 1024,
    marginHorizontal: 'auto',
    pointerEvents: 'auto'
  },
  input: {
    flex: 1,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    fontSize: 18,
    minWidth: 0,
    color: 'white'
  },
  addButton: {
    backgroundColor: 'white',
    borderRadius: 5,
    padding: 10
  },
  addButtonText: {
    fontSize: 18,
    color: 'black'
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    gap: 4,
    borderBottomColor: 'grey',
    borderBottomWidth: 1,
    pointerEvents: 'auto',
    maxWidth: 1024,
    color : 'white',
  },
  todoText : {
    flex : 1,
    fontSize : 18,
    color : 'white'
  },
  completedText : {
    textDecorationLine : 'line-through',
    color : 'grey'
  },
  deleteButton : {
    backgroundColor : "red",
    borderRadius : '50%'
  }
})

