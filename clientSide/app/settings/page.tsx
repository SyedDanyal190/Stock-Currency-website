import { AccountSettings } from "@/components/account-settings"
import { TradingPreferences } from "@/components/trading-preferences"
import { NotificationSettings } from "@/components/notification-settings"
import { SecuritySettings } from "@/components/security-settings"
import { APISettings } from "@/components/api-settings"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account and trading preferences</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <AccountSettings />
          <SecuritySettings />
        </div>
        <div className="space-y-6">
          <TradingPreferences />
          <NotificationSettings />
          <APISettings />
        </div>
      </div>
    </div>
  )
}
