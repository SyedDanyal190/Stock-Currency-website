import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, Plus, Trash2 } from "lucide-react"

const watchlistItems = [
  { symbol: "AAPL", name: "Apple Inc.", price: "$175.43", change: "+1.35%", positive: true },
  { symbol: "MSFT", name: "Microsoft Corp.", price: "$378.85", change: "+0.92%", positive: true },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: "$138.21", change: "-0.45%", positive: false },
  { symbol: "TSLA", name: "Tesla Inc.", price: "$248.50", change: "-1.23%", positive: false },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: "$456.78", change: "+3.45%", positive: true },
]

export function WatchlistManager() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>My Watchlist</CardTitle>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Stock
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {watchlistItems.map((item) => (
            <div key={item.symbol} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <div>
                  <div className="font-medium">{item.symbol}</div>
                  <div className="text-sm text-muted-foreground">{item.name}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="font-mono">{item.price}</div>
                  <Badge variant={item.positive ? "default" : "destructive"} className="text-xs">
                    {item.change}
                  </Badge>
                </div>

                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
