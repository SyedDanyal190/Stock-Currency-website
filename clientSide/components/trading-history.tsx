"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function TradingHistory() {
  const trades = [
    {
      id: 1,
      symbol: "AAPL",
      type: "BUY",
      quantity: 10,
      price: 150.25,
      total: 1502.5,
      date: "2025-12-11 14:32",
      status: "Completed",
    },
    {
      id: 2,
      symbol: "MSFT",
      type: "SELL",
      quantity: 5,
      price: 380.5,
      total: 1902.5,
      date: "2025-12-11 13:15",
      status: "Completed",
    },
    {
      id: 3,
      symbol: "GOOGL",
      type: "BUY",
      quantity: 3,
      price: 140.8,
      total: 422.4,
      date: "2025-12-10 10:45",
      status: "Completed",
    },
    {
      id: 4,
      symbol: "TSLA",
      type: "BUY",
      quantity: 2,
      price: 250.3,
      total: 500.6,
      date: "2025-12-10 09:20",
      status: "Pending",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Trades</CardTitle>
        <CardDescription>Your trading history and transaction details</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {trades.map((trade) => (
            <div
              key={trade.id}
              className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold">{trade.symbol}</span>
                  <Badge variant={trade.type === "BUY" ? "default" : "destructive"}>{trade.type}</Badge>
                  <Badge variant="outline">{trade.status}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{trade.date}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  {trade.quantity} @ ${trade.price}
                </p>
                <p className="text-sm text-muted-foreground">${trade.total.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
