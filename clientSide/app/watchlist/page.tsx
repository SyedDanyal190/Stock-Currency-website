import { WatchlistManager } from "@/components/watchlist-manager"
import { WatchlistChart } from "@/components/watchlist-chart"
import { PriceAlerts } from "@/components/price-alerts"

export default function WatchlistPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Watchlist</h1>
        <p className="text-muted-foreground">Monitor your favorite stocks and currencies</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <WatchlistManager />
        </div>
        <div>
          <PriceAlerts />
        </div>
      </div>

      <WatchlistChart />
    </div>
  )
}
