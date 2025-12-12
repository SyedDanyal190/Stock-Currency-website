"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

export function TradingPreferences() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Trading Preferences</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="confirmOrders">Confirm Orders</Label>
            <Switch id="confirmOrders" defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="autoRefresh">Auto Refresh Quotes</Label>
            <Switch id="autoRefresh" defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="soundAlerts">Sound Alerts</Label>
            <Switch id="soundAlerts" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Default Order Type</Label>
            <Select defaultValue="market">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="market">Market</SelectItem>
                <SelectItem value="limit">Limit</SelectItem>
                <SelectItem value="stop">Stop</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Default Quantity</Label>
            <Input defaultValue="100" />
          </div>

          <div className="space-y-2">
            <Label>Risk Level</Label>
            <Select defaultValue="moderate">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="conservative">Conservative</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="aggressive">Aggressive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
