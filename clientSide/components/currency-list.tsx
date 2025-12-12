import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const currencies = [
  { pair: "EUR/USD", rate: "1.0856", change: "+0.12%", high: "1.0890", low: "1.0834", positive: true },
  { pair: "GBP/USD", rate: "1.2734", change: "-0.08%", high: "1.2756", low: "1.2712", positive: false },
  { pair: "USD/JPY", rate: "149.67", change: "+0.34%", high: "150.12", low: "149.23", positive: true },
  { pair: "USD/CHF", rate: "0.8923", change: "-0.05%", high: "0.8945", low: "0.8901", positive: false },
  { pair: "AUD/USD", rate: "0.6543", change: "+0.21%", high: "0.6567", low: "0.6521", positive: true },
  { pair: "USD/CAD", rate: "1.3678", change: "-0.15%", high: "1.3698", low: "1.3654", positive: false },
  { pair: "NZD/USD", rate: "0.5987", change: "+0.18%", high: "0.6001", low: "0.5971", positive: true },
  { pair: "EUR/GBP", rate: "0.8523", change: "+0.09%", high: "0.8534", low: "0.8512", positive: true },
]

export function CurrencyList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Major Currency Pairs</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {currencies.map((currency) => (
            <div key={currency.pair} className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <div className="font-bold text-lg">{currency.pair}</div>
                <div className="text-sm text-muted-foreground">
                  H: {currency.high} L: {currency.low}
                </div>
              </div>

              <div className="text-right">
                <div className="font-mono text-lg">{currency.rate}</div>
                <Badge variant={currency.positive ? "default" : "destructive"} className="text-xs">
                  {currency.change}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
