"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

export function StockScreener() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Stock Screener</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Market Cap</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="mega">Mega Cap (&gt;$200B)</SelectItem>
                <SelectItem value="large">Large Cap ($10B-$200B)</SelectItem>
                <SelectItem value="mid">Mid Cap ($2B-$10B)</SelectItem>
                <SelectItem value="small">Small Cap ($300M-$2B)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Sector</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="technology">Technology</SelectItem>
                <SelectItem value="healthcare">Healthcare</SelectItem>
                <SelectItem value="financial">Financial</SelectItem>
                <SelectItem value="consumer">Consumer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Price Range: $10 - $500</Label>
            <Slider defaultValue={[10, 500]} max={1000} step={10} className="w-full" />
          </div>

          <div className="space-y-2">
            <Label>P/E Ratio: 5 - 30</Label>
            <Slider defaultValue={[5, 30]} max={50} step={1} className="w-full" />
          </div>

          <div className="space-y-2">
            <Label>Volume (M): 1 - 100</Label>
            <Slider defaultValue={[1, 100]} max={200} step={1} className="w-full" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>RSI</Label>
            <div className="flex gap-2">
              <Input placeholder="Min" />
              <Input placeholder="Max" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>52W Performance</Label>
            <div className="flex gap-2">
              <Input placeholder="Min %" />
              <Input placeholder="Max %" />
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button className="flex-1">Run Screen</Button>
          <Button variant="outline">Save Screen</Button>
          <Button variant="outline">Reset</Button>
        </div>
      </CardContent>
    </Card>
  )
}
