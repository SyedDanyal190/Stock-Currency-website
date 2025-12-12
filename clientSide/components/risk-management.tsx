"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AlertCircle } from "lucide-react"

export function RiskManagement() {
  const riskMetrics = [
    { label: "Portfolio Risk", value: 45, max: 100, color: "bg-amber-500" },
    { label: "Daily Loss Limit", value: 2.5, max: 5, color: "bg-green-500" },
    { label: "Position Exposure", value: 68, max: 100, color: "bg-blue-500" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Management</CardTitle>
        <CardDescription>Monitor your risk exposure and limits</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {riskMetrics.map((metric) => (
          <div key={metric.label}>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">{metric.label}</span>
              <span className="text-sm font-semibold">{metric.value.toFixed(1)}%</span>
            </div>
            <Progress value={metric.value} className="h-2" />
          </div>
        ))}

        <div className="mt-6 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg flex gap-2">
          <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-900">High Exposure Alert</p>
            <p className="text-xs text-amber-800 mt-1">Your position exposure is at 68%, consider reducing risk</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
