import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp } from "lucide-react"

const trendingTopics = [
  { topic: "Federal Reserve", mentions: 1247, trend: "+15%" },
  { topic: "AI Stocks", mentions: 892, trend: "+23%" },
  { topic: "Oil Prices", mentions: 634, trend: "+8%" },
  { topic: "Tesla Earnings", mentions: 567, trend: "+45%" },
  { topic: "Bitcoin ETF", mentions: 423, trend: "+12%" },
  { topic: "China Markets", mentions: 389, trend: "-5%" },
  { topic: "Interest Rates", mentions: 356, trend: "+18%" },
  { topic: "Tech Layoffs", mentions: 298, trend: "+7%" },
]

export function TrendingTopics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Trending Topics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted cursor-pointer">
              <div>
                <div className="font-medium text-sm">{topic.topic}</div>
                <div className="text-xs text-muted-foreground">{topic.mentions} mentions</div>
              </div>
              <Badge variant={topic.trend.startsWith("+") ? "default" : "destructive"} className="text-xs">
                {topic.trend}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
