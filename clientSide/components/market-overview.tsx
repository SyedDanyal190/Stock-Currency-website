import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

const marketData = [
  { name: "S&P 500", value: "4,567.89", change: "+1.2%", positive: true },
  { name: "NASDAQ", value: "14,234.56", change: "+0.8%", positive: true },
  { name: "DOW", value: "34,567.12", change: "-0.3%", positive: false },
  { name: "FTSE 100", value: "7,456.78", change: "+0.5%", positive: true },
]

export function MarketOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {marketData.map((market) => (
        <Card key={market.name}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{market.name}</CardTitle>
            {market.positive ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-600" />
            )}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{market.value}</div>
            <p className={`text-xs ${market.positive ? "text-green-600" : "text-red-600"}`}>{market.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
