export default function HousePage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">House</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your home, at a glance.</p>
      </header>

      {/* Room cards will live here */}
      <div className="grid grid-cols-2 gap-3">
        {['Maintenance', 'Finances', 'Garden', 'Family', 'Vehicles', 'Admin'].map((room) => (
          <div
            key={room}
            className="rounded-xl border bg-card p-4 text-sm font-medium text-muted-foreground"
          >
            {room}
          </div>
        ))}
      </div>
    </div>
  )
}
