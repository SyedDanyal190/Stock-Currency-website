import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, Percent } from "lucide-react"

const portfolioStats = [
  {
    title: "Total Value",
    value: "$124,567.89",
    change: "+$2,345.67",
    changePercent: "+1.92%",
    positive: true,
    icon: DollarSign,
  },
  {
    title: "Today's Change",
    value: "+$1,234.56",
    change: "+0.99%",
    changePercent: "vs yesterday",
    positive: true,
    icon: TrendingUp,
  },
  {
    title: "Total Return",
    value: "+$24,567.89",
    change: "+24.56%",
    changePercent: "all time",
    positive: true,
    icon: Percent,
  },
  {
    title: "Cash Balance",
    value: "$5,432.10",
    change: "Available",
    changePercent: "for trading",
    positive: true,
    icon: DollarSign,
  },
]

export function PortfolioSummary() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {portfolioStats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <span className={stat.positive ? "text-green-600" : "text-red-600"}>{stat.change}</span>
              <span className="ml-1">{stat.changePercent}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
