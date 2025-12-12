"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

export function TradingInterface() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Trading Terminal - AAPL</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline">$175.43</Badge>
            <Badge className="text-green-600">+1.35%</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="buy" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy" className="text-green-600">
              Buy
            </TabsTrigger>
            <TabsTrigger value="sell" className="text-red-600">
              Sell
            </TabsTrigger>
          </TabsList>

          <TabsContent value="buy" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="order-type">Order Type</Label>
                <Select defaultValue="market">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="market">Market</SelectItem>
                    <SelectItem value="limit">Limit</SelectItem>
                    <SelectItem value="stop">Stop</SelectItem>
                    <SelectItem value="stop-limit">Stop Limit</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" placeholder="100" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Limit Price</Label>
                <Input id="price" placeholder="175.43" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Select defaultValue="day">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">Day</SelectItem>
                    <SelectItem value="gtc">Good Till Canceled</SelectItem>
                    <SelectItem value="ioc">Immediate or Cancel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Estimated Cost:</span>
                <span className="font-mono">$17,543.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Available Cash:</span>
                <span className="font-mono">$25,000.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Commission:</span>
                <span className="font-mono">$0.00</span>
              </div>
            </div>

            <Button className="w-full bg-green-600 hover:bg-green-700">Place Buy Order</Button>
          </TabsContent>

          <TabsContent value="sell" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sell-order-type">Order Type</Label>
                <Select defaultValue="market">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="market">Market</SelectItem>
                    <SelectItem value="limit">Limit</SelectItem>
                    <SelectItem value="stop">Stop</SelectItem>
                    <SelectItem value="stop-limit">Stop Limit</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sell-quantity">Quantity</Label>
                <Input id="sell-quantity" placeholder="50" />
                <div className="text-xs text-muted-foreground">Available: 50 shares</div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sell-price">Limit Price</Label>
                <Input id="sell-price" placeholder="175.43" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sell-duration">Duration</Label>
                <Select defaultValue="day">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">Day</SelectItem>
                    <SelectItem value="gtc">Good Till Canceled</SelectItem>
                    <SelectItem value="ioc">Immediate or Cancel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Estimated Proceeds:</span>
                <span className="font-mono">$8,771.50</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Cost Basis:</span>
                <span className="font-mono">$8,260.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Estimated Gain/Loss:</span>
                <span className="font-mono text-green-600">+$511.50</span>
              </div>
            </div>

            <Button className="w-full bg-red-600 hover:bg-red-700">Place Sell Order</Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
