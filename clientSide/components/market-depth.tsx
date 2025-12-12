"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

export function MarketDepth() {
  const bidData = [
    { price: 150.2, size: 2500, percentage: 45 },
    { price: 150.15, size: 1800, percentage: 32 },
    { price: 150.1, size: 1200, percentage: 22 },
  ]

  const askData = [
    { price: 150.3, size: 1500, percentage: 35 },
    { price: 150.35, size: 2000, percentage: 47 },
    { price: 150.4, size: 900, percentage: 21 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Depth</CardTitle>
        <CardDescription>AAPL Order Book Depth</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Bids */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
            <TrendingUp className="h-3 w-3 text-green-500" /> BIDS
          </p>
          <div className="space-y-1">
            {bidData.map((bid, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="flex-1">
                  <div className="h-1.5 bg-green-500/30 rounded" style={{ width: `${bid.percentage}%` }}></div>
                </div>
                <span className="text-green-600 font-semibold">${bid.price}</span>
                <span className="text-muted-foreground w-12 text-right">{bid.size}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Asks */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1">
            <TrendingDown className="h-3 w-3 text-red-500" /> ASKS
          </p>
          <div className="space-y-1">
            {askData.map((ask, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="flex-1">
                  <div className="h-1.5 bg-red-500/30 rounded" style={{ width: `${ask.percentage}%` }}></div>
                </div>
                <span className="text-red-600 font-semibold">${ask.price}</span>
                <span className="text-muted-foreground w-12 text-right">{ask.size}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
