import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const sectors = [
  { name: "Technology", performance: 2.45, color: "bg-green-500" },
  { name: "Healthcare", performance: 1.23, color: "bg-green-400" },
  { name: "Financial", performance: 0.87, color: "bg-green-300" },
  { name: "Consumer Disc.", performance: 0.34, color: "bg-green-200" },
  { name: "Industrials", performance: -0.12, color: "bg-red-200" },
  { name: "Energy", performance: -0.56, color: "bg-red-300" },
  { name: "Utilities", performance: -1.23, color: "bg-red-400" },
  { name: "Real Estate", performance: -1.89, color: "bg-red-500" },
]

export function SectorPerformance() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sector Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sectors.map((sector) => (
            <div key={sector.name} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{sector.name}</span>
                <span className={`font-mono ${sector.performance >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {sector.performance >= 0 ? "+" : ""}
                  {sector.performance.toFixed(2)}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-4 h-2 rounded ${sector.color}`} />
                <Progress value={Math.abs(sector.performance) * 20} className="flex-1 h-2" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
