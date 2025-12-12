import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const stocks = [
  { symbol: "AAPL", name: "Apple Inc.", price: "$175.43", change: "+1.35%", positive: true },
  { symbol: "MSFT", name: "Microsoft Corp.", price: "$378.85", change: "+0.92%", positive: true },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: "$138.21", change: "-0.45%", positive: false },
  { symbol: "AMZN", name: "Amazon.com Inc.", price: "$145.86", change: "+2.14%", positive: true },
  { symbol: "TSLA", name: "Tesla Inc.", price: "$248.50", change: "-1.23%", positive: false },
]

export function TopStocks() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Stocks</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {stocks.map((stock) => (
            <div key={stock.symbol} className="flex items-center justify-between">
              <div>
                <div className="font-medium">{stock.symbol}</div>
                <div className="text-sm text-muted-foreground">{stock.name}</div>
              </div>
              <div className="text-right">
                <div className="font-mono">{stock.price}</div>
                <Badge variant={stock.positive ? "default" : "destructive"} className="text-xs">
                  {stock.change}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
