export default function TasksPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
        <p className="mt-1 text-sm text-muted-foreground">Things that need doing.</p>
      </header>

      {/* Task list will live here */}
      <div className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">
        No tasks yet
      </div>
    </div>
  )
}
