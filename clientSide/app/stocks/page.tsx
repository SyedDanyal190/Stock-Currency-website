import { StockList } from "@/components/stock-list"
import { StockFilters } from "@/components/stock-filters"
import { MarketIndices } from "@/components/market-indices"

export default function StocksPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Stocks</h1>
        <p className="text-muted-foreground">Browse and track stocks from major exchanges</p>
      </div>

      <MarketIndices />
      <StockFilters />
      <StockList />
    </div>
  )
}
