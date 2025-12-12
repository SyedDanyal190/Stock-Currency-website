import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const news = [
  {
    title: "Fed Signals Potential Rate Cut in December",
    source: "Reuters",
    time: "2 hours ago",
    category: "Federal Reserve",
  },
  {
    title: "Tech Stocks Rally on AI Optimism",
    source: "Bloomberg",
    time: "4 hours ago",
    category: "Technology",
  },
  {
    title: "Oil Prices Surge on Supply Concerns",
    source: "CNBC",
    time: "6 hours ago",
    category: "Commodities",
  },
  {
    title: "Dollar Strengthens Against Major Currencies",
    source: "Financial Times",
    time: "8 hours ago",
    category: "Forex",
  },
]

export function MarketNews() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Market News</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {news.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="font-medium text-sm leading-tight">{item.title}</div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{item.source}</span>
                <span>•</span>
                <span>{item.time}</span>
                <Badge variant="outline" className="text-xs">
                  {item.category}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
