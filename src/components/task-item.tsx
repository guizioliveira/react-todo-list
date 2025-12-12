import * as Checkbox from "@radix-ui/react-checkbox"
import { Check, Trash } from "phosphor-react"
import { useAppDispatch } from "@/app/store/hooks"
import {
  removeTask,
  type TTask,
  toggleTaskStatus,
} from "@/app/store/task-slices"

interface ITaskProps {
  task: TTask
}

export function TaskItem({ task }: ITaskProps) {
  const dispatch = useAppDispatch()

  function confirmDeletation() {
    if (!confirm("Are you sure you want to delete this task?")) {
      return
    }

    dispatch(removeTask(task.id))
  }

  return (
    <div className="flex w-full items-start justify-between gap-3 rounded-lg border border-zinc-700 bg-zinc-800 p-4">
      <div className="flex flex-1 gap-3">
        <Checkbox.Root
          checked={task.isCompleted}
          className={`h-6 w-6 cursor-pointer rounded-full ${task.isCompleted ? "border-none" : "border-2 border-sky-500"}`}
          id={`checkout-${task.id}`}
          onCheckedChange={() => dispatch(toggleTaskStatus(task.id))}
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
        className="cursor-pointer rounded-md text-zinc-500 hover:text-red-400"
        onClick={confirmDeletation}
        title="Delete"
        type="button"
      >
        <Trash size={24} />
      </button>
    </div>
  )
}
