import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const currencies = [
  { pair: "EUR/USD", rate: "1.0856", change: "+0.12%", positive: true },
  { pair: "GBP/USD", rate: "1.2734", change: "-0.08%", positive: false },
  { pair: "USD/JPY", rate: "149.67", change: "+0.34%", positive: true },
  { pair: "USD/CHF", rate: "0.8923", change: "-0.05%", positive: false },
  { pair: "AUD/USD", rate: "0.6543", change: "+0.21%", positive: true },
]

export function CurrencyRates() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Currency Exchange Rates</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {currencies.map((currency) => (
            <div key={currency.pair} className="flex items-center justify-between">
              <div className="font-medium">{currency.pair}</div>
              <div className="text-right">
                <div className="font-mono">{currency.rate}</div>
                <div className={`text-xs ${currency.positive ? "text-green-600" : "text-red-600"}`}>
                  {currency.change}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
