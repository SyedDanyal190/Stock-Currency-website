import { CompanyProfile } from "@/components/company-profile"
import { FinancialStatements } from "@/components/financial-statements"
import { AnalystRatings } from "@/components/analyst-ratings"
import { PeerComparison } from "@/components/peer-comparison"
import { ResearchReports } from "@/components/research-reports"

export default function ResearchPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Research Center</h1>
        <p className="text-muted-foreground">In-depth company analysis and research reports</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CompanyProfile />
          <FinancialStatements />
        </div>
        <div className="space-y-6">
          <AnalystRatings />
          <ResearchReports />
        </div>
      </div>

      <PeerComparison />
    </div>
  )
}
