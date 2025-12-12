"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function WatchlistChart() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Watchlist Performance</CardTitle>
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
        <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-medium text-muted-foreground">Watchlist Performance Comparison</div>
            <div className="text-sm text-muted-foreground mt-2">Interactive chart showing relative performance</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
