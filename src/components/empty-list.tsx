import { ClipboardText } from "phosphor-react"

export function EmptyList() {
  return (
    <div className="flex h-60 flex-col items-center justify-center gap-4 rounded-t-lg border-zinc-800 border-t text-zinc-400">
      <ClipboardText className="text-zinc-700" size={56} weight="regular" />
      <p className="text-center">
        <strong>You don&apos;t have tasks registered yet</strong>
        <br />
        Add new tasks and organize your to-do items
      </p>
    </div>
  )
}
