import { OptionsChain } from "@/components/options-chain"
import { OptionsCalculator } from "@/components/options-calculator"
import { OptionsStrategies } from "@/components/options-strategies"
import { VolatilitySurface } from "@/components/volatility-surface"
import { GreeksAnalysis } from "@/components/greeks-analysis"

export default function OptionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Options Trading</h1>
        <p className="text-muted-foreground">Advanced options analysis and trading tools</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <OptionsChain />
        <OptionsCalculator />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <OptionsStrategies />
        <VolatilitySurface />
        <GreeksAnalysis />
      </div>
    </div>
  )
}
