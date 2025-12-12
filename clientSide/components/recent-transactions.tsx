import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const transactions = [
  {
    type: "BUY",
    symbol: "AAPL",
    shares: 10,
    price: "$175.43",
    total: "$1,754.30",
    date: "2024-01-15",
    time: "09:30 AM",
  },
  {
    type: "SELL",
    symbol: "GOOGL",
    shares: 5,
    price: "$138.21",
    total: "$691.05",
    date: "2024-01-14",
    time: "02:15 PM",
  },
  {
    type: "BUY",
    symbol: "MSFT",
    shares: 3,
    price: "$378.85",
    total: "$1,136.55",
    date: "2024-01-12",
    time: "11:45 AM",
  },
  {
    type: "DIVIDEND",
    symbol: "AAPL",
    shares: 50,
    price: "$0.24",
    total: "$12.00",
    date: "2024-01-10",
    time: "Market Close",
  },
]

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((transaction, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Badge
                  variant={
                    transaction.type === "BUY" ? "default" : transaction.type === "SELL" ? "destructive" : "secondary"
                  }
                  className="w-16 justify-center"
                >
                  {transaction.type}
                </Badge>
                <div>
                  <div className="font-medium">{transaction.symbol}</div>
                  <div className="text-sm text-muted-foreground">
                    {transaction.shares} shares @ {transaction.price}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-mono">{transaction.total}</div>
                <div className="text-xs text-muted-foreground">
                  {transaction.date} {transaction.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
