import type { TTask } from "./task-item"

interface ITaskTrackerProps {
  tasks: TTask[]
}

export function TaskTracker({ tasks }: ITaskTrackerProps) {
  const tasksCounter = tasks.length
  const completedTasks = tasks.filter(
    (task) => task.isCompleted === true
  ).length

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex gap-2 font-bold text-sky-500 text-sm">
        Tasks Created{" "}
        <span className="rounded-full bg-zinc-700 px-2 py-[2px] font-bold text-xs text-zinc-200">
          {tasksCounter}
        </span>
      </div>

      <div className="flex gap-2 font-bold text-sm text-violet-400">
        Completed{" "}
        <span className="rounded-full bg-zinc-700 px-2 py-[2px] font-bold text-xs text-zinc-200">
          {completedTasks} of {tasksCounter}
        </span>
      </div>
    </div>
  )
}
