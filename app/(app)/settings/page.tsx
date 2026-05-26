export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your household and account.</p>
      </header>

      {/* Settings sections will live here */}
      <div className="space-y-3">
        {['Account', 'Gmail sync', 'Notifications', 'Household members'].map((section) => (
          <div
            key={section}
            className="rounded-xl border bg-card p-4 text-sm font-medium text-muted-foreground"
          >
            {section}
          </div>
        ))}
      </div>
    </div>
  )
}
