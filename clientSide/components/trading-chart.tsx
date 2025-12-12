"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function TradingChart() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>AAPL - Apple Inc.</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              1D
            </Button>
            <Button variant="outline" size="sm">
              1W
            </Button>
            <Button variant="default" size="sm">
              1M
            </Button>
            <Button variant="outline" size="sm">
              1Y
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">$175.43</div>
            <div className="text-sm text-green-600">+2.34 (+1.35%)</div>
            <div className="text-xs text-muted-foreground mt-2">Interactive chart would be rendered here</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
