import { useAutoAnimate } from "@formkit/auto-animate/react"
import { useMemo } from "react"
import { useAppSelector } from "@/app/store/hooks"
import { EmptyList } from "./empty-list"
import { TaskItem } from "./task-item"

export function TaskList() {
  const tasks = useAppSelector((state) => state.taskReducer.items)
  const [animateRef] = useAutoAnimate()

  const sortedTasks = useMemo(
    () =>
      [...tasks].sort((a, b) => {
        if (a.isCompleted !== b.isCompleted) {
          return b.isCompleted ? -1 : 1
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }),
    [tasks]
  )

  if (tasks.length === 0) {
    return <EmptyList />
  }

  return (
    <div className="mb-4 space-y-3" ref={animateRef}>
      {sortedTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  )
}
