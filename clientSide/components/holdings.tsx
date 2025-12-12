import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"

const holdings = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    shares: 50,
    avgCost: "$165.20",
    currentPrice: "$175.43",
    value: "$8,771.50",
    gainLoss: "+$511.50",
    gainLossPercent: "+6.20%",
    positive: true,
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corp.",
    shares: 25,
    avgCost: "$350.00",
    currentPrice: "$378.85",
    value: "$9,471.25",
    gainLoss: "+$721.25",
    gainLossPercent: "+8.24%",
    positive: true,
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    shares: 30,
    avgCost: "$145.00",
    currentPrice: "$138.21",
    value: "$4,146.30",
    gainLoss: "-$203.70",
    gainLossPercent: "-4.69%",
    positive: false,
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc.",
    shares: 15,
    avgCost: "$260.00",
    currentPrice: "$248.50",
    value: "$3,727.50",
    gainLoss: "-$172.50",
    gainLossPercent: "-4.42%",
    positive: false,
  },
]

export function Holdings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Holdings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {holdings.map((holding) => (
            <div key={holding.symbol} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-bold text-lg">{holding.symbol}</div>
                  <div className="text-sm text-muted-foreground">{holding.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {holding.shares} shares @ {holding.avgCost}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="font-mono">{holding.currentPrice}</div>
                  <div className="text-sm text-muted-foreground">Current</div>
                </div>

                <div className="text-right">
                  <div className="font-mono font-bold">{holding.value}</div>
                  <div className="text-sm text-muted-foreground">Market Value</div>
                </div>

                <div className="text-right">
                  <div className={`font-mono ${holding.positive ? "text-green-600" : "text-red-600"}`}>
                    {holding.gainLoss}
                  </div>
                  <Badge variant={holding.positive ? "default" : "destructive"} className="text-xs">
                    {holding.gainLossPercent}
                  </Badge>
                </div>

                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
