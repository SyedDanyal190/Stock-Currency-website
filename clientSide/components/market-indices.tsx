import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

const indices = [
  { name: "S&P 500", value: "4,567.89", change: "+1.2%", points: "+54.32", positive: true },
  { name: "NASDAQ", value: "14,234.56", change: "+0.8%", points: "+112.45", positive: true },
  { name: "DOW JONES", value: "34,567.12", change: "-0.3%", points: "-98.76", positive: false },
  { name: "RUSSELL 2000", value: "1,876.54", change: "+0.6%", points: "+11.23", positive: true },
]

export function MarketIndices() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {indices.map((index) => (
        <Card key={index.name}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-muted-foreground">{index.name}</div>
                <div className="text-xl font-bold">{index.value}</div>
                <div className="flex items-center gap-1 text-sm">
                  {index.positive ? (
                    <TrendingUp className="h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600" />
                  )}
                  <span className={index.positive ? "text-green-600" : "text-red-600"}>
                    {index.change} ({index.points})
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
