
import { Todo } from "../types/Todos";

export interface TodoState {
   todos: Todo[]
   query: string
}

export type TodoAction = 
    |{type: 'add'; title: string}
    |{type: 'completed'; id: number}
    |{type: 'delete'; id: number}


export const initialState: TodoState = {
    todos: [
        
    ],
    query: '',
    
}

let nextId = 1

export function todoReducer ( state: TodoState, action: TodoAction): TodoState {
    switch (action.type) {
        case 'add':
            return {...state, todos:[...state.todos, {id: nextId++, title: action.title, completed: false}] }
        case 'completed':
            return{...state, todos: state.todos.map((todo) => 
                todo.id === action.id
                ? {...todo, completed: !todo.completed}
                : todo
            )}
        case 'delete':
            return {...state, todos: state.todos.filter((todo) => todo.id !== action.id)}
    }
} 