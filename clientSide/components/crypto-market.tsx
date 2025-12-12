import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const cryptoData = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: "$43,567.89",
    change: "+2.45%",
    volume: "$28.5B",
    marketCap: "$850.2B",
    positive: true,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: "$2,456.78",
    change: "+1.87%",
    volume: "$15.2B",
    marketCap: "$295.4B",
    positive: true,
  },
  {
    symbol: "BNB",
    name: "Binance Coin",
    price: "$312.45",
    change: "-0.56%",
    volume: "$2.1B",
    marketCap: "$48.7B",
    positive: false,
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: "$98.76",
    change: "+4.23%",
    volume: "$3.8B",
    marketCap: "$42.1B",
    positive: true,
  },
  {
    symbol: "ADA",
    name: "Cardano",
    price: "$0.4567",
    change: "-1.23%",
    volume: "$1.2B",
    marketCap: "$16.2B",
    positive: false,
  },
]

export function CryptoMarket() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Cryptocurrencies</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {cryptoData.map((crypto) => (
            <div key={crypto.symbol} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <div className="font-bold text-lg">{crypto.symbol}</div>
                <div className="text-sm text-muted-foreground">{crypto.name}</div>
                <div className="text-xs text-muted-foreground">Vol: {crypto.volume}</div>
              </div>

              <div className="text-right">
                <div className="font-mono text-lg">{crypto.price}</div>
                <Badge variant={crypto.positive ? "default" : "destructive"} className="text-xs">
                  {crypto.change}
                </Badge>
                <div className="text-xs text-muted-foreground mt-1">{crypto.marketCap}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
