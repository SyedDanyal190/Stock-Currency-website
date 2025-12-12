import { CurrencyConverter } from "@/components/currency-converter"
import { CurrencyList } from "@/components/currency-list"
import { CurrencyChart } from "@/components/currency-chart"

export default function CurrenciesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Currencies</h1>
        <p className="text-muted-foreground">Foreign exchange rates and currency conversion</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CurrencyConverter />
        <CurrencyChart />
      </div>

      <CurrencyList />
    </div>
  )
}
