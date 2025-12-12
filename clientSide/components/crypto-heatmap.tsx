"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const cryptoHeatmapData = [
  { name: "Bitcoin", gain: 15.3, size: "Large Cap" },
  { name: "Ethereum", gain: 8.7, size: "Large Cap" },
  { name: "Cardano", gain: 12.5, size: "Mid Cap" },
  { name: "Ripple", gain: -2.3, size: "Large Cap" },
  { name: "Solana", gain: 22.1, size: "Mid Cap" },
  { name: "Polkadot", gain: 5.8, size: "Mid Cap" },
  { name: "Litecoin", gain: 3.2, size: "Mid Cap" },
  { name: "Dogecoin", gain: -1.5, size: "Mid Cap" },
]

export function CryptoHeatmap() {
  const getHeatmapColor = (gain: number) => {
    if (gain > 10) return "bg-green-600"
    if (gain > 5) return "bg-green-500"
    if (gain > 0) return "bg-green-400"
    if (gain > -5) return "bg-red-400"
    return "bg-red-600"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Heatmap</CardTitle>
        <CardDescription>Cryptocurrency performance overview</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {cryptoHeatmapData.map((crypto) => (
            <div key={crypto.name} className={`p-3 rounded-lg text-white text-center ${getHeatmapColor(crypto.gain)}`}>
              <p className="font-medium text-sm">{crypto.name}</p>
              <p className="text-xs opacity-90">
                {crypto.gain > 0 ? "+" : ""}
                {crypto.gain}%
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
