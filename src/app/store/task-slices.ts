import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit"
import { tasks } from "@/__mocks/tasks"

export type TTask = {
  id: string
  description: string
  isCompleted: boolean
  createdAt: string
  completedAt?: string
}

type TTaskState = {
  items: TTask[]
}

const initialState: TTaskState = {
  items: tasks,
}

const taskSlices = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action: PayloadAction<TTask>) {
        state.items.push(action.payload)
      },
      prepare(newTask: string) {
        return {
          payload: {
            id: nanoid(),
            description: newTask,
            isCompleted: false,
            createdAt: new Date().toISOString(),
          },
        }
      },
    },

    toggleTaskStatus(state, action: PayloadAction<string>) {
      const id = action.payload
      const task = state.items.find((t) => t.id === id)

      if (task) {
        if (task.isCompleted) {
          task.completedAt = undefined
        } else {
          task.completedAt = new Date().toISOString()
        }

        task.isCompleted = !task.isCompleted
      }
    },

    removeTask(state, action: PayloadAction<string>) {
      const id = action.payload
      state.items = state.items.filter((t) => t.id !== id)
    },
  },
})

export const { addTask, toggleTaskStatus, removeTask } = taskSlices.actions
export const taskReducer = taskSlices.reducer
