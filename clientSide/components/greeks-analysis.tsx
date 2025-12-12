"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Greek {
  name: string
  symbol: string
  callValue: number
  putValue: number
  description: string
}

export function GreeksAnalysis() {
  const greeks: Greek[] = [
    {
      name: "Delta",
      symbol: "Δ",
      callValue: 0.65,
      putValue: -0.35,
      description: "Rate of change vs stock price",
    },
    {
      name: "Gamma",
      symbol: "Γ",
      callValue: 0.045,
      putValue: 0.045,
      description: "Rate of change of delta",
    },
    {
      name: "Theta",
      symbol: "Θ",
      callValue: -0.042,
      putValue: 0.038,
      description: "Time decay per day",
    },
    {
      name: "Vega",
      symbol: "ν",
      callValue: 0.145,
      putValue: 0.145,
      description: "Sensitivity to volatility",
    },
    {
      name: "Rho",
      symbol: "ρ",
      callValue: 0.052,
      putValue: -0.048,
      description: "Sensitivity to interest rates",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Greeks Analysis</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {greeks.map((greek, idx) => (
          <div key={idx} className="border border-border rounded p-2 space-y-1">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-sm">
                  {greek.name} ({greek.symbol})
                </h3>
                <p className="text-xs text-muted-foreground">{greek.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">Call:</span>
                <span
                  className={
                    greek.callValue > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                  }
                >
                  {greek.callValue > 0 ? "+" : ""}
                  {greek.callValue.toFixed(3)}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-muted-foreground">Put:</span>
                <span
                  className={
                    greek.putValue > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                  }
                >
                  {greek.putValue > 0 ? "+" : ""}
                  {greek.putValue.toFixed(3)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
