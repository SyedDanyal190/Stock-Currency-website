"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function NotificationSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="priceAlerts">Price Alerts</Label>
            <p className="text-sm text-muted-foreground">Get notified when prices hit your targets</p>
          </div>
          <Switch id="priceAlerts" defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="orderFills">Order Fills</Label>
            <p className="text-sm text-muted-foreground">Notifications when orders are executed</p>
          </div>
          <Switch id="orderFills" defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="marketNews">Market News</Label>
            <p className="text-sm text-muted-foreground">Breaking news and market updates</p>
          </div>
          <Switch id="marketNews" />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="earnings">Earnings Reports</Label>
            <p className="text-sm text-muted-foreground">Upcoming earnings for your holdings</p>
          </div>
          <Switch id="earnings" defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="emailDigest">Daily Email Digest</Label>
            <p className="text-sm text-muted-foreground">Daily summary of your portfolio</p>
          </div>
          <Switch id="emailDigest" />
        </div>
      </CardContent>
    </Card>
  )
}
