"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

const defiMetrics = [
  { label: "Total Value Locked", value: "$124.5B", change: "+12.5%", positive: true },
  { label: "Active Users", value: "2.3M", change: "+8.2%", positive: true },
  { label: "Average Gas Price", value: "45 Gwei", change: "-3.1%", positive: true },
  { label: "Staking Rewards APY", value: "15.2%", change: "+2.4%", positive: true },
]

export function DeFiMetrics() {
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>DeFi Metrics</CardTitle>
        <CardDescription>Decentralized finance market overview</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {defiMetrics.map((metric, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="text-xs text-muted-foreground">{metric.label}</p>
              <p className="font-bold text-lg">{metric.value}</p>
            </div>
            <div className={`flex items-center gap-1 text-sm ${metric.positive ? "text-green-500" : "text-red-500"}`}>
              {metric.positive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span>{metric.change}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
