"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function PortfolioChart() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Portfolio Performance</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              1M
            </Button>
            <Button variant="default" size="sm">
              3M
            </Button>
            <Button variant="outline" size="sm">
              1Y
            </Button>
            <Button variant="outline" size="sm">
              ALL
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">+24.56%</div>
            <div className="text-sm text-muted-foreground">Total Return</div>
            <div className="text-xs text-muted-foreground mt-2">Portfolio performance chart</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
