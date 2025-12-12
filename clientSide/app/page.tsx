import { MarketOverview } from "@/components/market-overview"
import { TopStocks } from "@/components/top-stocks"
import { CurrencyRates } from "@/components/currency-rates"
import { MarketNews } from "@/components/market-news"
import { TradingChart } from "@/components/trading-chart"

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Market Dashboard</h1>
        <p className="text-muted-foreground">Real-time market data, portfolio tracking, and financial insights</p>
      </div>

      <MarketOverview />

      <div className="grid gap-6 lg:grid-cols-2">
        <TradingChart />
        <CurrencyRates />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TopStocks />
        <MarketNews />
      </div>
    </div>
  )
}
