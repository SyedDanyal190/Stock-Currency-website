"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function VolatilitySurface() {
  const strikes = [150, 152, 155, 157, 160]
  const expirations = ["7D", "14D", "30D", "60D", "90D"]

  const volatilityData = [
    [28.5, 27.8, 26.2, 24.5, 23.1],
    [27.2, 26.4, 24.9, 23.2, 21.8],
    [25.8, 25.0, 23.5, 21.9, 20.5],
    [27.1, 26.3, 24.8, 23.1, 21.7],
    [28.9, 28.2, 26.6, 24.9, 23.5],
  ]

  const getColorForVol = (vol: number) => {
    if (vol > 27) return "bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100"
    if (vol > 24) return "bg-yellow-100 dark:bg-yellow-900 text-yellow-900 dark:text-yellow-100"
    if (vol > 21) return "bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100"
    return "bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Volatility Surface</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th className="py-2 px-2">Strike</th>
                {expirations.map((exp) => (
                  <th key={exp} className="py-2 px-2 text-right">
                    {exp}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {strikes.map((strike, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="py-2 px-2 font-semibold">${strike}</td>
                  {volatilityData[i].map((vol, j) => (
                    <td key={j} className={`py-2 px-2 text-right font-semibold rounded ${getColorForVol(vol)}`}>
                      {vol.toFixed(1)}%
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
