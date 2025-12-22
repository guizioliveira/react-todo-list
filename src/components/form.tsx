import { PlusCircle } from "phosphor-react"
import { type FormEvent, useState } from "react"
import { useAppDispatch } from "@/app/store/hooks"
import { addTask } from "@/app/store/task-slices"

export function Form() {
  const [newTask, setNewTask] = useState<string>("")
  const dispatch = useAppDispatch()

  function handleCreateNewTask(event: FormEvent) {
    event.preventDefault()

    if (!newTask.trim()) {
      return
    }

    dispatch(addTask(newTask))
    setNewTask("")
  }

  return (
    <form
      className="-mt-[3.4rem] mb-16 flex gap-2"
      onSubmit={handleCreateNewTask}
    >
      <input
        className="w-full rounded-lg border border-zinc-950 bg-zinc-800 p-4"
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Add a new task..."
        value={newTask}
      />
      <button
        className="flex not-disabled:cursor-pointer items-center gap-2 rounded-lg bg-sky-700 p-4 font-bold not-disabled:hover:bg-sky-600 disabled:opacity-70"
        disabled={!newTask.trim().length}
        type="submit"
      >
        Add
        <PlusCircle weight="bold" />
      </button>
    </form>
  )
}
