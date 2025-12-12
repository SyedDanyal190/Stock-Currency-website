import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const orderBookData = {
  bids: [
    { price: 175.42, size: 500, total: 500 },
    { price: 175.41, size: 300, total: 800 },
    { price: 175.4, size: 750, total: 1550 },
    { price: 175.39, size: 200, total: 1750 },
    { price: 175.38, size: 400, total: 2150 },
  ],
  asks: [
    { price: 175.43, size: 300, total: 300 },
    { price: 175.44, size: 600, total: 900 },
    { price: 175.45, size: 250, total: 1150 },
    { price: 175.46, size: 800, total: 1950 },
    { price: 175.47, size: 150, total: 2100 },
  ],
}

export function OrderBook() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Book</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <div className="grid grid-cols-3 gap-2 text-xs font-medium text-muted-foreground mb-2">
              <div>Price</div>
              <div className="text-right">Size</div>
              <div className="text-right">Total</div>
            </div>

            <div className="space-y-1">
              {orderBookData.asks.reverse().map((ask, index) => (
                <div key={index} className="grid grid-cols-3 gap-2 text-xs">
                  <div className="font-mono text-red-600">{ask.price.toFixed(2)}</div>
                  <div className="font-mono text-right">{ask.size}</div>
                  <div className="font-mono text-right text-muted-foreground">{ask.total}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-b py-2 text-center">
            <div className="text-lg font-bold">175.43</div>
            <div className="text-xs text-muted-foreground">Last Price</div>
          </div>

          <div>
            <div className="space-y-1">
              {orderBookData.bids.map((bid, index) => (
                <div key={index} className="grid grid-cols-3 gap-2 text-xs">
                  <div className="font-mono text-green-600">{bid.price.toFixed(2)}</div>
                  <div className="font-mono text-right">{bid.size}</div>
                  <div className="font-mono text-right text-muted-foreground">{bid.total}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
