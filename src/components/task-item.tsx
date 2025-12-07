import * as Checkbox from "@radix-ui/react-checkbox"
import { Check, Trash } from "phosphor-react"

export type TTask = {
  id: string
  description: string
  isCompleted: boolean
  createdAt: Date
  completedAt?: Date
}

interface ITaskProps {
  task: TTask
  changeStatus: (id: string) => void
  deleteTask: (id: string) => void
}

export function TaskItem({ task, changeStatus, deleteTask }: ITaskProps) {
  return (
    <div className="flex w-full items-start justify-between gap-3 rounded-lg border border-zinc-700 bg-zinc-800 p-4">
      <div className="flex gap-3">
        <Checkbox.Root
          checked={task.isCompleted}
          className={`h-6 w-6 rounded-full focus:outline-none ${task.isCompleted ? "border-none" : "border-2 border-sky-500"}`}
          id={`checkout-${task.id}`}
          onCheckedChange={() => changeStatus(task.id)}
        >
          <Checkbox.Indicator className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500">
            <Check />
          </Checkbox.Indicator>
        </Checkbox.Root>
        <label
          className={`flex-1 cursor-pointer ${task.isCompleted ? "text-zinc-600 line-through" : "text-zinc-200"}`}
          htmlFor={`checkout-${task.id}`}
        >
          {task.description}
        </label>
      </div>
      <button
        className="text-zinc-500 hover:text-red-400"
        onClick={() => deleteTask(task.id)}
        title="Delete"
        type="button"
      >
        <Trash size={24} />
      </button>
    </div>
  )
}
