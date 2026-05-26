export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-8">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight">HomeBase</h1>
          <p className="text-sm text-muted-foreground">
            Every corner of home, in one calm place.
          </p>
        </div>

        {/* Auth UI will be wired here */}
        <div className="rounded-xl border bg-card p-6 text-center text-sm text-muted-foreground">
          Login form coming soon
        </div>
      </div>
    </main>
  )
}
