"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function OptionsCalculator() {
  const [stockPrice, setStockPrice] = useState(155)
  const [strikePrice, setStrikePrice] = useState(155)
  const [volatility, setVolatility] = useState(25)
  const [timeToExp, setTimeToExp] = useState(30)
  const [riskFreeRate, setRiskFreeRate] = useState(4.5)

  const calculateBlackScholes = () => {
    const S = stockPrice
    const K = strikePrice
    const T = timeToExp / 365
    const r = riskFreeRate / 100
    const sigma = volatility / 100

    const d1 = (Math.log(S / K) + (r + (sigma * sigma) / 2) * T) / (sigma * Math.sqrt(T))
    const d2 = d1 - sigma * Math.sqrt(T)

    const N = (x: number) => 0.5 * (1 + Math.erf(x / Math.sqrt(2)))

    const callPrice = S * N(d1) - K * Math.exp(-r * T) * N(d2)
    const putPrice = K * Math.exp(-r * T) * N(-d2) - S * N(-d1)

    return { callPrice, putPrice }
  }

  const { callPrice, putPrice } = calculateBlackScholes()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Black-Scholes Calculator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4">
          <div>
            <Label className="text-sm">Stock Price: ${stockPrice.toFixed(2)}</Label>
            <Input
              type="range"
              min="100"
              max="200"
              step="1"
              value={stockPrice}
              onChange={(e) => setStockPrice(Number(e.target.value))}
            />
          </div>
          <div>
            <Label className="text-sm">Strike Price: ${strikePrice.toFixed(2)}</Label>
            <Input
              type="range"
              min="100"
              max="200"
              step="1"
              value={strikePrice}
              onChange={(e) => setStrikePrice(Number(e.target.value))}
            />
          </div>
          <div>
            <Label className="text-sm">Volatility: {volatility}%</Label>
            <Input
              type="range"
              min="5"
              max="100"
              step="1"
              value={volatility}
              onChange={(e) => setVolatility(Number(e.target.value))}
            />
          </div>
          <div>
            <Label className="text-sm">Days to Expiration: {timeToExp}</Label>
            <Input
              type="range"
              min="1"
              max="365"
              step="1"
              value={timeToExp}
              onChange={(e) => setTimeToExp(Number(e.target.value))}
            />
          </div>
          <div>
            <Label className="text-sm">Risk-Free Rate: {riskFreeRate}%</Label>
            <Input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={riskFreeRate}
              onChange={(e) => setRiskFreeRate(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="border-t border-border pt-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm">Call Price:</span>
            <span className="font-bold text-green-600 dark:text-green-400">${callPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm">Put Price:</span>
            <span className="font-bold text-red-600 dark:text-red-400">${putPrice.toFixed(2)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
