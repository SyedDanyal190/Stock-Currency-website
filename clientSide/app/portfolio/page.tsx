import { PortfolioSummary } from "@/components/portfolio-summary"
import { Holdings } from "@/components/holdings"
import { PortfolioChart } from "@/components/portfolio-chart"
import { RecentTransactions } from "@/components/recent-transactions"

export default function PortfolioPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Portfolio</h1>
        <p className="text-muted-foreground">Track your investments and performance</p>
      </div>

      <PortfolioSummary />

      <div className="grid gap-6 lg:grid-cols-2">
        <PortfolioChart />
        <RecentTransactions />
      </div>

      <Holdings />
    </div>
  )
}
