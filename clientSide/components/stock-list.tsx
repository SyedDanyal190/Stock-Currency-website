import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Plus } from "lucide-react"

const stocks = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    sector: "Technology",
    price: "$175.43",
    change: "+1.35%",
    volume: "45.2M",
    positive: true,
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    sector: "Technology",
    price: "$378.85",
    change: "+0.92%",
    volume: "23.1M",
    positive: true,
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    sector: "Technology",
    price: "$138.21",
    change: "-0.45%",
    volume: "28.7M",
    positive: false,
  },
  {
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    sector: "Consumer Discretionary",
    price: "$145.86",
    change: "+2.14%",
    volume: "35.4M",
    positive: true,
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc.",
    sector: "Consumer Discretionary",
    price: "$248.50",
    change: "-1.23%",
    volume: "67.8M",
    positive: false,
  },
  {
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    sector: "Technology",
    price: "$456.78",
    change: "+3.45%",
    volume: "41.2M",
    positive: true,
  },
  {
    symbol: "META",
    name: "Meta Platforms Inc.",
    sector: "Technology",
    price: "$334.12",
    change: "+1.87%",
    volume: "19.6M",
    positive: true,
  },
  {
    symbol: "JPM",
    name: "JPMorgan Chase & Co.",
    sector: "Financial Services",
    price: "$156.89",
    change: "-0.67%",
    volume: "12.3M",
    positive: false,
  },
]

export function StockList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>All Stocks</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stocks.map((stock) => (
            <div key={stock.symbol} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-bold text-lg">{stock.symbol}</div>
                  <div className="text-sm text-muted-foreground">{stock.name}</div>
                  <Badge variant="outline" className="text-xs mt-1">
                    {stock.sector}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="font-mono text-lg">{stock.price}</div>
                  <div className={`text-sm ${stock.positive ? "text-green-600" : "text-red-600"}`}>{stock.change}</div>
                </div>

                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Volume</div>
                  <div className="font-mono text-sm">{stock.volume}</div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Star className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
