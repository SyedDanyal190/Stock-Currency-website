import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const sentimentData = {
  overall: 72,
  bullish: 45,
  bearish: 28,
  neutral: 27,
  fearGreed: 68,
  vix: 18.5,
}

const sentimentIndicators = [
  { name: "Put/Call Ratio", value: 0.85, trend: "down", description: "Bullish sentiment" },
  { name: "Insider Trading", value: 2.3, trend: "up", description: "Increased buying" },
  { name: "Margin Debt", value: 1.2, trend: "neutral", description: "Stable levels" },
  { name: "Short Interest", value: 15.6, trend: "down", description: "Decreasing shorts" },
]

export function MarketSentiment() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Sentiment</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600">{sentimentData.overall}%</div>
          <div className="text-sm text-muted-foreground">Overall Bullish</div>
          <Progress value={sentimentData.overall} className="mt-2" />
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-semibold text-green-600">{sentimentData.bullish}%</div>
            <div className="text-xs text-muted-foreground">Bullish</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-gray-600">{sentimentData.neutral}%</div>
            <div className="text-xs text-muted-foreground">Neutral</div>
          </div>
          <div>
            <div className="text-lg font-semibold text-red-600">{sentimentData.bearish}%</div>
            <div className="text-xs text-muted-foreground">Bearish</div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm">Fear & Greed Index</span>
            <span className="font-mono text-sm">{sentimentData.fearGreed}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm">VIX</span>
            <span className="font-mono text-sm">{sentimentData.vix}</span>
          </div>
        </div>

        <div className="space-y-3">
          {sentimentIndicators.map((indicator) => (
            <div key={indicator.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {indicator.trend === "up" && <TrendingUp className="h-4 w-4 text-green-600" />}
                {indicator.trend === "down" && <TrendingDown className="h-4 w-4 text-red-600" />}
                {indicator.trend === "neutral" && <Minus className="h-4 w-4 text-gray-600" />}
                <div>
                  <div className="text-sm font-medium">{indicator.name}</div>
                  <div className="text-xs text-muted-foreground">{indicator.description}</div>
                </div>
              </div>
              <span className="font-mono text-sm">{indicator.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
