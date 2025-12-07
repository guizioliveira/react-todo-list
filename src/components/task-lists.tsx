import { useAutoAnimate } from "@formkit/auto-animate/react"
import { EmptyList } from "./empty-list"
import { TaskItem, type TTask } from "./task-item"

interface ITaskList {
  tasks: TTask[]
  updateTaskStatus: (id: string) => void
  deleteTask: (id: string) => void
}

export function TaskList({ tasks, updateTaskStatus, deleteTask }: ITaskList) {
  const [animateRef] = useAutoAnimate()

  if (tasks.length === 0) {
    return <EmptyList />
  }

  return (
    <div className="mb-4 space-y-3" ref={animateRef}>
      {tasks
        .sort((a, b) => {
          if (a.isCompleted !== b.isCompleted) {
            return b.isCompleted ? -1 : 1
          }
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          )
        })
        .map((task) => (
          <TaskItem
            changeStatus={updateTaskStatus}
            deleteTask={deleteTask}
            key={task.id}
            task={task}
          />
        ))}
    </div>
  )
}
