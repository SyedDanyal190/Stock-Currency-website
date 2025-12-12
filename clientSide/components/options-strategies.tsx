"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Strategy {
  name: string
  description: string
  profitAt: string
  maxProfit: string
  maxLoss: string
  breakeven: string
}

export function OptionsStrategies() {
  const strategies: Strategy[] = [
    {
      name: "Bull Call Spread",
      description: "Buy call at lower strike, sell call at higher strike",
      profitAt: "When stock price rises",
      maxProfit: "Limited to spread width",
      maxLoss: "Premium paid",
      breakeven: "Long call strike + net debit",
    },
    {
      name: "Iron Condor",
      description: "Sell call spread & put spread with same expiration",
      profitAt: "When stock stays in range",
      maxProfit: "Total premium collected",
      maxLoss: "Width of spread - premium",
      breakeven: "Strike prices ± net credit",
    },
    {
      name: "Long Straddle",
      description: "Buy call and put at same strike and expiration",
      profitAt: "Large moves in either direction",
      maxProfit: "Unlimited (call side)",
      maxLoss: "Total premium paid",
      breakeven: "Strike ± total premium",
    },
    {
      name: "Covered Call",
      description: "Own stock, sell call against position",
      profitAt: "Stock stays flat or rises slightly",
      maxProfit: "Strike price + premium",
      maxLoss: "Stock downside - premium",
      breakeven: "Stock cost - premium received",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Options Strategies</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {strategies.map((strategy, idx) => (
          <div key={idx} className="border border-border rounded-lg p-3 space-y-2 hover:bg-muted/50">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold text-sm">{strategy.name}</h3>
              <Badge variant="secondary" className="text-xs">
                Strategy
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{strategy.description}</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Max Profit:</span> {strategy.maxProfit}
              </div>
              <div>
                <span className="text-muted-foreground">Max Loss:</span> {strategy.maxLoss}
              </div>
              <div>
                <span className="text-muted-foreground">Breakeven:</span> {strategy.breakeven}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
