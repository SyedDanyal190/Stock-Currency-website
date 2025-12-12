"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ChainData {
  strike: number
  callBid: number
  callAsk: number
  callVolume: number
  callOpenInterest: number
  putBid: number
  putAsk: number
  putVolume: number
  putOpenInterest: number
}

export function OptionsChain() {
  const chainData: ChainData[] = [
    {
      strike: 150,
      callBid: 5.2,
      callAsk: 5.3,
      callVolume: 1250,
      callOpenInterest: 8900,
      putBid: 0.15,
      putAsk: 0.2,
      putVolume: 850,
      putOpenInterest: 2100,
    },
    {
      strike: 152,
      callBid: 4.1,
      callAsk: 4.2,
      callVolume: 2100,
      callOpenInterest: 12450,
      putBid: 0.4,
      putAsk: 0.45,
      putVolume: 1200,
      putOpenInterest: 3200,
    },
    {
      strike: 155,
      callBid: 2.85,
      callAsk: 2.95,
      callVolume: 3450,
      callOpenInterest: 25600,
      putBid: 1.2,
      putAsk: 1.25,
      putVolume: 2800,
      putOpenInterest: 8900,
    },
    {
      strike: 157,
      callBid: 1.95,
      callAsk: 2.05,
      callVolume: 2800,
      callOpenInterest: 18900,
      putBid: 2.1,
      putAsk: 2.15,
      putVolume: 2100,
      putOpenInterest: 11200,
    },
    {
      strike: 160,
      callBid: 0.95,
      callAsk: 1.05,
      callVolume: 1850,
      callOpenInterest: 9800,
      putBid: 4.2,
      putAsk: 4.3,
      putVolume: 950,
      putOpenInterest: 5600,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Options Chain - AAPL (Exp: Jan 17)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-2 font-semibold">Calls</th>
                <th className="text-right py-2 px-2">Bid</th>
                <th className="text-right py-2 px-2">Ask</th>
                <th className="text-right py-2 px-2">Volume</th>
                <th className="text-right py-2 px-2">OI</th>
                <th className="text-center py-2 px-2 font-semibold">Strike</th>
                <th className="text-left py-2 px-2 font-semibold">Puts</th>
                <th className="text-right py-2 px-2">Bid</th>
                <th className="text-right py-2 px-2">Ask</th>
                <th className="text-right py-2 px-2">Volume</th>
                <th className="text-right py-2 px-2">OI</th>
              </tr>
            </thead>
            <tbody>
              {chainData.map((row, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-muted/50">
                  <td colSpan={5} className="text-right py-2 px-2">
                    <div className="flex items-center justify-end gap-2">
                      <span className="text-green-600 dark:text-green-400">${row.callBid.toFixed(2)}</span>
                      <span className="text-green-600 dark:text-green-400">${row.callAsk.toFixed(2)}</span>
                      <span className="text-muted-foreground">{row.callVolume}</span>
                      <Badge variant="outline">{row.callOpenInterest}</Badge>
                    </div>
                  </td>
                  <td className="text-center font-bold py-2 px-2">${row.strike}</td>
                  <td colSpan={5} className="text-left py-2 px-2">
                    <div className="flex items-center gap-2">
                      <span className="text-red-600 dark:text-red-400">${row.putBid.toFixed(2)}</span>
                      <span className="text-red-600 dark:text-red-400">${row.putAsk.toFixed(2)}</span>
                      <span className="text-muted-foreground">{row.putVolume}</span>
                      <Badge variant="outline">{row.putOpenInterest}</Badge>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
