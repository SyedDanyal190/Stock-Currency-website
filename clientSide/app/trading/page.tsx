import { TradingInterface } from "@/components/trading-interface"
import { OrderBook } from "@/components/order-book"
import { TradingHistory } from "@/components/trading-history"
import { RiskManagement } from "@/components/risk-management"
import { MarketDepth } from "@/components/market-depth"

export default function TradingPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Trading Terminal</h1>
        <p className="text-muted-foreground">Professional trading interface with advanced order management</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TradingInterface />
        </div>
        <div className="space-y-6">
          <OrderBook />
          <MarketDepth />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TradingHistory />
        <RiskManagement />
      </div>
    </div>
  )
}
