import { SeasonalEffectsCard } from "@/components/effects/seasonal-effects-card"

export default function SettingsAppearance() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Cài đặt</h1>
        <p className="text-sm text-muted-foreground">
          Tuỳ biến giao diện và hiệu ứng theo mùa.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <SeasonalEffectsCard />

        {/* <div className="rounded-xl border bg-card p-4">
          <div className="text-sm font-medium">Khác</div>
          <div className="mt-2 text-sm text-muted-foreground">
            (UI placeholder) Các mục cài đặt khác sẽ bổ sung sau.
          </div>
        </div> */}
      </div>
    </div>
  )
}
