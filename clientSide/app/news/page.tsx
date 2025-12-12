import { NewsFilters } from "@/components/news-filters"
import { NewsList } from "@/components/news-list"
import { TrendingTopics } from "@/components/trending-topics"

export default function NewsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Market News</h1>
        <p className="text-muted-foreground">Latest financial news and market insights</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <NewsFilters />
          <NewsList />
        </div>
        <div>
          <TrendingTopics />
        </div>
      </div>
    </div>
  )
}
