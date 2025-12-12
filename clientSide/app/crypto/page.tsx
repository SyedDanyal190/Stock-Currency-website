import { CryptoMarket } from "@/components/crypto-market"
import { CryptoChart } from "@/components/crypto-chart"
import { CryptoNews } from "@/components/crypto-news"
import { DeFiMetrics } from "@/components/defi-metrics"
import { CryptoHeatmap } from "@/components/crypto-heatmap"

export default function CryptoPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Cryptocurrency</h1>
        <p className="text-muted-foreground">Digital assets, DeFi metrics, and crypto market analysis</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CryptoChart />
        <DeFiMetrics />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <CryptoMarket />
        <CryptoHeatmap />
        <CryptoNews />
      </div>
    </div>
  )
}
