"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const cryptoNews = [
  {
    id: 1,
    title: "Bitcoin ETF Approval Boosts Market Sentiment",
    source: "CryptoNews",
    category: "Bitcoin",
    time: "2 hours ago",
  },
  {
    id: 2,
    title: "Ethereum Layer 2 Solutions See Record TVL",
    source: "DeFi Today",
    category: "Ethereum",
    time: "4 hours ago",
  },
  {
    id: 3,
    title: "Central Banks Explore Digital Currencies",
    source: "FinanceDaily",
    category: "Regulation",
    time: "6 hours ago",
  },
  {
    id: 4,
    title: "NFT Market Recovery Shows Green Signals",
    source: "Digital Assets",
    category: "NFT",
    time: "8 hours ago",
  },
  {
    id: 5,
    title: "Staking Rewards Reach 15% Annual Yield",
    source: "CryptoNews",
    category: "DeFi",
    time: "10 hours ago",
  },
]

export function CryptoNews() {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Bitcoin: "bg-orange-500",
      Ethereum: "bg-purple-500",
      Regulation: "bg-red-500",
      NFT: "bg-blue-500",
      DeFi: "bg-green-500",
    }
    return colors[category] || "bg-gray-500"
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Crypto News</CardTitle>
        <CardDescription>Latest updates and market movements</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {cryptoNews.map((news) => (
          <div key={news.id} className="border-b pb-4 last:border-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <p className="font-medium text-sm">{news.title}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {news.source} • {news.time}
                </p>
              </div>
              <Badge className={`${getCategoryColor(news.category)} text-white text-xs`}>{news.category}</Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
