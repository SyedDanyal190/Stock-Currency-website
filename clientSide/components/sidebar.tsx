"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Briefcase,
  Newspaper,
  Star,
  Settings,
  Home,
  Activity,
  Target,
  Filter,
  FileText,
  Bitcoin,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Stocks", href: "/stocks", icon: TrendingUp },
  { name: "Currencies", href: "/currencies", icon: DollarSign },
  { name: "Crypto", href: "/crypto", icon: Bitcoin },
  { name: "Portfolio", href: "/portfolio", icon: Briefcase },
  { name: "Trading", href: "/trading", icon: Activity },
  { name: "Options", href: "/options", icon: Target },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Screener", href: "/screener", icon: Filter },
  { name: "Research", href: "/research", icon: FileText },
  { name: "News", href: "/news", icon: Newspaper },
  { name: "Watchlist", href: "/watchlist", icon: Star },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-muted/40 border-r">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold">TradePro</span>
        </div>
      </div>

      <nav className="px-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
