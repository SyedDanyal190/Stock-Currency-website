"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const cryptoChartData = [
  { time: "00:00", BTC: 42500, ETH: 2250, XRP: 0.52, ADA: 0.65 },
  { time: "04:00", BTC: 42800, ETH: 2280, XRP: 0.53, ADA: 0.66 },
  { time: "08:00", BTC: 41900, ETH: 2210, XRP: 0.51, ADA: 0.64 },
  { time: "12:00", BTC: 43200, ETH: 2320, XRP: 0.54, ADA: 0.67 },
  { time: "16:00", BTC: 43500, ETH: 2350, XRP: 0.55, ADA: 0.68 },
  { time: "20:00", BTC: 44100, ETH: 2400, XRP: 0.56, ADA: 0.7 },
  { time: "24:00", BTC: 44500, ETH: 2420, XRP: 0.57, ADA: 0.71 },
]

export function CryptoChart() {
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>Crypto Price Trends</CardTitle>
        <CardDescription>24-hour price movements for major cryptocurrencies</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={cryptoChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="BTC" stroke="#F7931A" dot={false} />
            <Line yAxisId="left" type="monotone" dataKey="ETH" stroke="#627EEA" dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="XRP" stroke="#23292F" dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="ADA" stroke="#0033AD" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
