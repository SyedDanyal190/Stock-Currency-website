import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const newsArticles = [
  {
    title: "Federal Reserve Signals Potential Rate Cut in December Meeting",
    summary:
      "Fed officials hint at possible monetary policy adjustment as inflation shows signs of cooling across major economic indicators.",
    source: "Reuters",
    time: "2 hours ago",
    category: "Federal Reserve",
    image: "/placeholder.svg?height=100&width=150",
  },
  {
    title: "Tech Stocks Rally on Renewed AI Investment Optimism",
    summary:
      "Major technology companies see significant gains as investors show renewed confidence in artificial intelligence sector growth.",
    source: "Bloomberg",
    time: "4 hours ago",
    category: "Technology",
    image: "/placeholder.svg?height=100&width=150",
  },
  {
    title: "Oil Prices Surge 3% on Middle East Supply Concerns",
    summary:
      "Crude oil futures jump as geopolitical tensions raise concerns about potential supply disruptions in key producing regions.",
    source: "CNBC",
    time: "6 hours ago",
    category: "Commodities",
    image: "/placeholder.svg?height=100&width=150",
  },
  {
    title: "Dollar Strengthens Against Major Currencies Ahead of Jobs Report",
    summary: "The US dollar gains ground against euro and yen as markets anticipate Friday's employment data release.",
    source: "Financial Times",
    time: "8 hours ago",
    category: "Forex",
    image: "/placeholder.svg?height=100&width=150",
  },
  {
    title: "Electric Vehicle Sales Show Strong Q4 Growth Despite Market Headwinds",
    summary: "EV manufacturers report robust quarterly sales figures, defying broader automotive industry challenges.",
    source: "Wall Street Journal",
    time: "10 hours ago",
    category: "Automotive",
    image: "/placeholder.svg?height=100&width=150",
  },
]

export function NewsList() {
  return (
    <div className="space-y-4">
      {newsArticles.map((article, index) => (
        <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex gap-4">
              <Image
                src={article.image || "/placeholder.svg"}
                alt={article.title}
                width={150}
                height={100}
                className="rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-lg leading-tight">{article.title}</h3>
                  <Badge variant="outline" className="text-xs ml-2 flex-shrink-0">
                    {article.category}
                  </Badge>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{article.summary}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-medium">{article.source}</span>
                  <span>•</span>
                  <span>{article.time}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
