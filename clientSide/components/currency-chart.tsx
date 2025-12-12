"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function CurrencyChart() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>EUR/USD</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              1D
            </Button>
            <Button variant="default" size="sm">
              1W
            </Button>
            <Button variant="outline" size="sm">
              1M
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-48 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold">1.0856</div>
            <div className="text-sm text-green-600">+0.0012 (+0.11%)</div>
            <div className="text-xs text-muted-foreground mt-2">Currency chart visualization</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
