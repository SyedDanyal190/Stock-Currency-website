import { TechnicalAnalysis } from "@/components/technical-analysis"
import { MarketSentiment } from "@/components/market-sentiment"
import { EconomicCalendar } from "@/components/economic-calendar"
import { SectorPerformance } from "@/components/sector-performance"
import { AdvancedCharts } from "@/components/advanced-charts"
import { MarketHeatmap } from "@/components/market-heatmap"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Market Analytics</h1>
        <p className="text-muted-foreground">Advanced market analysis and technical indicators</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AdvancedCharts />
        <TechnicalAnalysis />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <MarketSentiment />
        <SectorPerformance />
        <MarketHeatmap />
      </div>

      <EconomicCalendar />
    </div>
  )
}
