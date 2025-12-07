import { useAutoAnimate } from "@formkit/auto-animate/react"
import { PlusCircle } from "phosphor-react"
import { type FormEvent, useState } from "react"
import { v4 as uuidv4 } from "uuid"
import { tasks as mockedTasks } from "@/__mocks/tasks"
import { EmptyList } from "@/components/empty-list"
import { Header } from "@/components/header"
import { TaskItem, type TTask } from "@/components/task-item"
import { TaskTracker } from "@/components/task-tracker"

export function App() {
  const [tasks, setTasks] = useState<TTask[]>(mockedTasks)
  const [newTask, setNewTask] = useState<string>("")

  const [animateRef] = useAutoAnimate()

  const completedTasks = tasks.filter(
    (task) => task.isCompleted === true
  ).length

  function handleCreateNewTask(event: FormEvent) {
    event.preventDefault()

    if (newTask.trim().length !== 0) {
      setTasks([
        ...tasks,
        {
          id: uuidv4(),
          description: newTask,
          isCompleted: false,
          createdAt: new Date(),
        },
      ])
    }
    setNewTask("")
  }

  function handleUpdateNewTaskValue(event: FormEvent<HTMLInputElement>) {
    const currentTask = event.currentTarget.value
    setNewTask(currentTask)
  }

  function handleUpdateTaskStatus(taskId: string) {
    const tasksFilteredById = tasks.map((task) => {
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted }
      }
      return task
    })

    setTasks(tasksFilteredById)
  }

  function handleDeleteTask(taskId: string) {
    const tasksWithoutDeleteId = tasks.filter((task) => task.id !== taskId)

    if (!confirm("Are you sure you want to delete this task?")) {
      return
    }
    setTasks(tasksWithoutDeleteId)
  }

  return (
    <>
      <Header />
      <main className="mx-auto w-full p-6 md:max-w-screen-md md:px-0">
        <form
          className="-mt-[3.4rem] mb-16 flex gap-2"
          onSubmit={handleCreateNewTask}
        >
          <input
            className="w-full rounded-lg border border-zinc-950 bg-zinc-800 p-4"
            onChange={handleUpdateNewTaskValue}
            placeholder="Add a new task..."
            value={newTask}
          />
          <button
            className="flex items-center gap-2 rounded-lg bg-sky-700 p-4 font-bold disabled:opacity-70"
            disabled={!newTask.trim().length}
            type="submit"
          >
            Add
            <PlusCircle weight="bold" />
          </button>
        </form>

        <TaskTracker
          completedTaskes={completedTasks}
          tasksCounter={tasks.length}
        />

        <div className="mt-6">
          {tasks.length > 0 ? (
            <div className="mb-4 space-y-3" ref={animateRef}>
              {tasks
                .sort((a, b) => {
                  if (a.isCompleted !== b.isCompleted) {
                    return b.isCompleted ? -1 : 1
                  }
                  return (
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
                  )
                })
                .map((task) => (
                  <TaskItem
                    changeStatus={handleUpdateTaskStatus}
                    deleteTask={handleDeleteTask}
                    key={task.id}
                    task={task}
                  />
                ))}
            </div>
          ) : (
            <EmptyList />
          )}
        </div>
      </main>
    </>
  )
}
