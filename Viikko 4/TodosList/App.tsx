import  AsyncStorage  from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Row from './components/Row';
import { Todo } from './types/Todos';

const STORAGE_KEY = 'TODO_LIST_ITEMS'

export default function App() {

  const [input, setInput] = useState<string>('') 
  const [Todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    (async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY)
        if (json) setTodos(JSON.parse(json))
      } catch (e) {
    }
    })()
  }, [])

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(Todos))
  }, [Todos])

  const addTodo = () => {
    if (input.trim()) {
      setTodos(prev => [
        ...prev,
        {id: Date.now() , text: input.trim(), completed: 0 },
      ])
      setInput('')
    }
  }

  const toggleTodo =  (id: number, completed: number) => {
      setTodos(prev => 
        prev.map(todo =>
          todo.id === id
          ? {...todo, completed: completed === 1 ? 0 : 1}
          : todo
      )
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.title}>Todo List</Text>
          <TextInput
            value={input}
            placeholder='Enter Task'
            onSubmitEditing={addTodo}
            onChangeText={setInput}
          />
        </View>
        <FlatList<Todo>
          data={Todos}
          keyExtractor={(Todo) => Todo.id.toString()}
          renderItem={({ item }) => (
            <Row
              item={ item }
              toggleTodo={toggleTodo}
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 24,
    marginBottom: 16,
    textAlign: 'center',
  },


});
