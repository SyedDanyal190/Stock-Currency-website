import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus } from "lucide-react"

const alerts = [
  {
    symbol: "AAPL",
    condition: "Above $180.00",
    current: "$175.43",
    status: "Active",
  },
  {
    symbol: "TSLA",
    condition: "Below $240.00",
    current: "$248.50",
    status: "Active",
  },
  {
    symbol: "MSFT",
    condition: "Above $380.00",
    current: "$378.85",
    status: "Active",
  },
]

export function PriceAlerts() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Price Alerts</CardTitle>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Alert
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert, index) => (
            <div key={index} className="p-3 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium">{alert.symbol}</div>
                <Badge variant="outline" className="text-xs">
                  {alert.status}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground">Alert when {alert.condition}</div>
              <div className="text-sm">
                Current: <span className="font-mono">{alert.current}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
