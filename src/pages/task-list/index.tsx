import { Form } from "@/components/form"
import { Header } from "@/components/header"
import { TaskList } from "@/components/task-lists"
import { Tracker } from "@/components/tracker"

export function App() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full p-6 md:max-w-screen-md md:px-0">
        <Form />

        <Tracker />

        <div className="mt-6">
          <TaskList />
        </div>
      </main>
    </>
  )
}
