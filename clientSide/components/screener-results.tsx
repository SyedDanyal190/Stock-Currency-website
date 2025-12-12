import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Plus } from "lucide-react"

const screenResults = [
  {
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    price: "$456.78",
    change: "+3.45%",
    volume: "41.2M",
    marketCap: "$1.12T",
    pe: 28.5,
    rsi: 67.2,
    positive: true,
  },
  {
    symbol: "AMD",
    name: "Advanced Micro Devices",
    price: "$142.56",
    change: "+2.87%",
    volume: "35.8M",
    marketCap: "$230.4B",
    pe: 22.1,
    rsi: 72.4,
    positive: true,
  },
  {
    symbol: "INTC",
    name: "Intel Corporation",
    price: "$48.92",
    change: "+1.23%",
    volume: "28.5M",
    marketCap: "$201.8B",
    pe: 15.6,
    rsi: 58.9,
    positive: true,
  },
]

export function ScreenerResults() {
  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Screen Results (3 matches)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {screenResults.map((stock) => (
            <div key={stock.symbol} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-bold text-lg">{stock.symbol}</div>
                  <div className="text-sm text-muted-foreground">{stock.name}</div>
                  <div className="text-xs text-muted-foreground">
                    P/E: {stock.pe} | RSI: {stock.rsi}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="font-mono text-lg">{stock.price}</div>
                  <Badge variant={stock.positive ? "default" : "destructive"} className="text-xs">
                    {stock.change}
                  </Badge>
                </div>

                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Volume</div>
                  <div className="font-mono text-sm">{stock.volume}</div>
                </div>

                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Market Cap</div>
                  <div className="font-mono text-sm">{stock.marketCap}</div>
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
