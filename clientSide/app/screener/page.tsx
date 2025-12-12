import { StockScreener } from "@/components/stock-screener"
import { ScreenerResults } from "@/components/screener-results"
import { SavedScreens } from "@/components/saved-screens"
import { ScreenerPresets } from "@/components/screener-presets"

export default function ScreenerPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Stock Screener</h1>
        <p className="text-muted-foreground">Find stocks based on technical and fundamental criteria</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div>
          <ScreenerPresets />
          <SavedScreens />
        </div>
        <div className="lg:col-span-3">
          <StockScreener />
          <ScreenerResults />
        </div>
      </div>
    </div>
  )
}
