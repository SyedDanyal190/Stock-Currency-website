"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, CandlestickChart, LineChart, TrendingUp } from "lucide-react"

export function AdvancedCharts() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Advanced Charts</CardTitle>
          <div className="flex items-center gap-2">
            <Select defaultValue="aapl">
              <SelectTrigger className="w-[120px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="aapl">AAPL</SelectItem>
                <SelectItem value="msft">MSFT</SelectItem>
                <SelectItem value="googl">GOOGL</SelectItem>
                <SelectItem value="tsla">TSLA</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex gap-1">
              <Button variant="outline" size="icon">
                <LineChart className="h-4 w-4" />
              </Button>
              <Button variant="default" size="icon">
                <CandlestickChart className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <BarChart3 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80 bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <div className="text-lg font-medium text-muted-foreground">Advanced TradingView Chart</div>
            <div className="text-sm text-muted-foreground mt-2">Candlestick chart with technical indicators</div>
            <div className="mt-4 flex gap-2 justify-center">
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
                3M
              </Button>
              <Button variant="outline" size="sm">
                1Y
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
