import { useReducer } from "react";
import { todoReducer, TodoState, initialState } from "../reducers/todoReducer";

export type useTodoResult = TodoState & {
    add: (title: string) => void
    completed: (id: number) => void
}

export function useTodo(): useTodoResult {
    const [todoState, changeTodoState] = useReducer(todoReducer, initialState)

   const add = (title: string) => {
    changeTodoState({ type: 'add', title})
   }
   const completed = (id: number) => {
    changeTodoState({ type: 'completed', id})
   }

   return {
    ...todoState,
    add,
    completed,
   }
}