import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock } from "lucide-react"

const economicEvents = [
  {
    time: "08:30",
    event: "Non-Farm Payrolls",
    country: "US",
    impact: "High",
    forecast: "180K",
    previous: "150K",
    actual: null,
  },
  {
    time: "10:00",
    event: "ISM Manufacturing PMI",
    country: "US",
    impact: "Medium",
    forecast: "49.2",
    previous: "48.7",
    actual: null,
  },
  {
    time: "14:00",
    event: "Fed Chair Speech",
    country: "US",
    impact: "High",
    forecast: null,
    previous: null,
    actual: null,
  },
  {
    time: "09:00",
    event: "GDP Growth Rate",
    country: "EU",
    impact: "High",
    forecast: "0.2%",
    previous: "0.1%",
    actual: "0.3%",
  },
  {
    time: "23:50",
    event: "Bank of Japan Rate Decision",
    country: "JP",
    impact: "High",
    forecast: "-0.10%",
    previous: "-0.10%",
    actual: null,
  },
]

export function EconomicCalendar() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Economic Calendar
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {economicEvents.map((event, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {event.time}
                </div>
                <div>
                  <div className="font-medium">{event.event}</div>
                  <div className="text-sm text-muted-foreground">{event.country}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Badge
                  variant={
                    event.impact === "High" ? "destructive" : event.impact === "Medium" ? "default" : "secondary"
                  }
                  className="text-xs"
                >
                  {event.impact}
                </Badge>

                <div className="text-right text-sm">
                  {event.forecast && (
                    <div>
                      <span className="text-muted-foreground">F:</span> {event.forecast}
                    </div>
                  )}
                  {event.previous && (
                    <div>
                      <span className="text-muted-foreground">P:</span> {event.previous}
                    </div>
                  )}
                  {event.actual && (
                    <div className="font-semibold">
                      <span className="text-muted-foreground">A:</span> {event.actual}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
