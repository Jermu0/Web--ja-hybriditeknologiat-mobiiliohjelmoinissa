import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import Row from './components/Row';
import { Todo } from './types/Todos';
import { useTodo } from './hooks/todoHook';
import { SafeAreaView } from 'react-native-safe-area-context';

//const STORAGE_KEY = 'TODO_LIST_ITEMS'

export default function App() {

  const [input, setInput] = useState<string>('') 
 // const [Todos, setTodos] = useState<Todo[]>([])

  const { todos, add, completed, } = useTodo()

  const handleAdd = () => {
    const title = input.trim()
    if (!title) return

    add(title)
    setInput('')
  }

  // useEffect(() => {
  //   (async () => {
  //     try {
  //       const json = await AsyncStorage.getItem(STORAGE_KEY)
  //       if (json) setTodos(JSON.parse(json))
  //     } catch (e) {
  //   }
  //   })()
  // }, [])

  // useEffect(() => {
  //   AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(Todos))
  // }, [Todos])

  // const addTodo = () => {
  //   if (input.trim()) {
  //     setTodos(prev => [
  //       ...prev,
  //       {id: Date.now() , text: input.trim(), completed: 0 },
  //     ])
  //     setInput('')
  //   }
  // }

  // const toggleTodo =  (id: number, completed: number) => {
  //     setTodos(prev => 
  //       prev.map(todo =>
  //         todo.id === id
  //         ? {...todo, completed: completed === 1 ? 0 : 1}
  //         : todo
  //     )
  //   )
  // }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <View style={styles.Row}>
          <TextInput
            style={styles.input}
            value={input}
            placeholder='Enter Task'
            onChangeText={setInput}
          />
          <Button title='Add' onPress={handleAdd} />
        </View>
        <FlatList<Todo>
          data={todos}
          keyExtractor={(Todo) => Todo.id.toString()}
          renderItem={({ item }) => (
            <Row
              item={ item }
              toggleTodo={completed}
              />
          )}
        />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  Row: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  input:{
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc'
  }



});