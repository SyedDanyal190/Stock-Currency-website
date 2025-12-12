import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

const technicalIndicators = [
  { name: "RSI (14)", value: 67.5, signal: "Overbought", color: "text-orange-600" },
  { name: "MACD", value: 2.34, signal: "Bullish", color: "text-green-600" },
  { name: "Bollinger Bands", value: 0.85, signal: "Neutral", color: "text-gray-600" },
  { name: "Stochastic", value: 78.2, signal: "Overbought", color: "text-orange-600" },
  { name: "Williams %R", value: -25.6, signal: "Bullish", color: "text-green-600" },
  { name: "CCI", value: 145.3, signal: "Overbought", color: "text-orange-600" },
]

const movingAverages = [
  { period: "SMA 20", value: "$172.45", position: "Above", trend: "Bullish" },
  { period: "SMA 50", value: "$168.90", position: "Above", trend: "Bullish" },
  { period: "SMA 200", value: "$155.20", position: "Above", trend: "Bullish" },
  { period: "EMA 12", value: "$174.20", position: "Above", trend: "Bullish" },
]

export function TechnicalAnalysis() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Technical Analysis - AAPL</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-semibold mb-3">Technical Indicators</h4>
          <div className="space-y-3">
            {technicalIndicators.map((indicator) => (
              <div key={indicator.name} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{indicator.name}</span>
                    <span className="text-sm font-mono">{indicator.value}</span>
                  </div>
                  <Progress value={Math.abs(indicator.value)} className="h-2" />
                </div>
                <Badge variant="outline" className={`ml-3 ${indicator.color}`}>
                  {indicator.signal}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Moving Averages</h4>
          <div className="space-y-2">
            {movingAverages.map((ma) => (
              <div key={ma.period} className="flex items-center justify-between text-sm">
                <span className="font-medium">{ma.period}</span>
                <span className="font-mono">{ma.value}</span>
                <Badge variant={ma.trend === "Bullish" ? "default" : "destructive"} className="text-xs">
                  {ma.trend}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
