import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const heatmapData = [
  { symbol: "AAPL", change: 2.45, size: "large" },
  { symbol: "MSFT", change: 1.23, size: "large" },
  { symbol: "GOOGL", change: -0.87, size: "medium" },
  { symbol: "AMZN", change: 3.12, size: "large" },
  { symbol: "TSLA", change: -2.34, size: "medium" },
  { symbol: "META", change: 1.87, size: "medium" },
  { symbol: "NVDA", change: 4.56, size: "medium" },
  { symbol: "NFLX", change: -1.23, size: "small" },
  { symbol: "CRM", change: 0.98, size: "small" },
  { symbol: "UBER", change: -0.45, size: "small" },
  { symbol: "SNAP", change: 2.11, size: "small" },
  { symbol: "ZOOM", change: -1.67, size: "small" },
]

export function MarketHeatmap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Heatmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-2 h-64">
          {heatmapData.map((stock) => {
            const getColor = (change: number) => {
              if (change > 2) return "bg-green-600"
              if (change > 0) return "bg-green-400"
              if (change > -2) return "bg-red-400"
              return "bg-red-600"
            }

            const getSize = (size: string) => {
              switch (size) {
                case "large":
                  return "col-span-2 row-span-2"
                case "medium":
                  return "col-span-2"
                default:
                  return "col-span-1"
              }
            }

            return (
              <div
                key={stock.symbol}
                className={`${getColor(stock.change)} ${getSize(
                  stock.size,
                )} rounded-lg p-2 flex flex-col justify-center items-center text-white text-center`}
              >
                <div className="font-bold text-sm">{stock.symbol}</div>
                <div className="text-xs">
                  {stock.change >= 0 ? "+" : ""}
                  {stock.change.toFixed(2)}%
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
