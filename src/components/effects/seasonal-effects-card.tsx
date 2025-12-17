import { Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { usePreferences, type EffectIntensity } from "@/components/preferences/preferences-context"
import type { SeasonEffect } from "@/components/effects/season-overlay"

const SEASON_VALUES: SeasonEffect[] = ["off", "snow", "rain", "wind", "heat", "christmas", "tet", "leaves"]
const INTENSITY_VALUES: EffectIntensity[] = ["low", "medium", "high"]

function isSeasonEffect(v: string): v is SeasonEffect {
  return (SEASON_VALUES as string[]).includes(v)
}
function isIntensity(v: string): v is EffectIntensity {
  return (INTENSITY_VALUES as string[]).includes(v)
}

export function SeasonalEffectsCard() {
  const { prefs, setSeasonEffect, setIntensity } = usePreferences()

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="h-4 w-4" />
          Seasonal Effects
        </CardTitle>
      </CardHeader>

      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <div className="text-sm text-muted-foreground">Hiệu ứng</div>
          <Select
            value={prefs.seasonEffect}
            onValueChange={(v) => {
              if (isSeasonEffect(v)) setSeasonEffect(v)
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn hiệu ứng" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="off">Tắt</SelectItem>
              <SelectItem value="snow">❄️ Tuyết rơi (ưu tiên nền đen)</SelectItem>
              <SelectItem value="rain">🌧️ Mưa (ưu tiên nền đen)</SelectItem>
              <SelectItem value="wind">💨 Gió (ưu tiên nền đen)</SelectItem>
              <SelectItem value="heat">☀️ Nắng nóng (ưu tiên nền đen)</SelectItem>
              <SelectItem value="christmas">🎅 Noel</SelectItem>
              <SelectItem value="tet">🧧 Tết</SelectItem>
              <SelectItem value="leaves">🍂 Lá rơi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <div className="text-sm text-muted-foreground">Mức độ</div>
          <Select
            value={prefs.intensity}
            onValueChange={(v) => {
              if (isIntensity(v)) setIntensity(v)
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn mức độ" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Nhẹ</SelectItem>
              <SelectItem value="medium">Vừa</SelectItem>
              <SelectItem value="high">Nhiều</SelectItem>
            </SelectContent>
          </Select>

          <div className="text-xs text-muted-foreground">
            Gợi ý: <span className="text-foreground">Nhẹ</span> để không rối mắt.
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
