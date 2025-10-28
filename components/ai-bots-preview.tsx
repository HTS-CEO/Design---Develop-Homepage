"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const bots = [
  {
    name: "Momentum Bot",
    roi: "+28.5%",
    risk: "Medium",
    status: "Active",
    subscribers: 1240,
    color: "from-primary to-secondary",
  },
  {
    name: "Grid Trader",
    roi: "+15.2%",
    risk: "Low",
    status: "Active",
    subscribers: 856,
    color: "from-secondary to-accent",
  },
  {
    name: "Arbitrage Pro",
    roi: "+42.8%",
    risk: "High",
    status: "Paused",
    subscribers: 2103,
    color: "from-accent to-primary",
  },
]

export default function AIBotsPreview() {
  return (
    <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-border/50">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold flex items-center gap-2">
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              AI Trading Bots
            </h3>
            <p className="text-xs text-muted-foreground mt-1">Automated strategies</p>
          </div>
          <Button size="sm" variant="outline" className="text-xs h-8 bg-transparent">
            View All
          </Button>
        </div>

        {/* Bots List */}
        <div className="space-y-3">
          {bots.map((bot, idx) => (
            <div
              key={idx}
              className="p-4 bg-gradient-to-r from-muted/40 to-muted/20 rounded-lg border border-border/30 hover:border-primary/50 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-sm">{bot.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{bot.subscribers.toLocaleString()} subscribers</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <svg className="w-3 h-3 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4" />
                    </svg>
                    <span className="font-bold text-sm text-accent">{bot.roi}</span>
                  </div>
                  <span
                    className={`text-xs font-semibold mt-1 inline-block px-2 py-1 rounded ${
                      bot.risk === "Low"
                        ? "bg-accent/20 text-accent"
                        : bot.risk === "Medium"
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {bot.risk} Risk
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${bot.color}`}
                    style={{ width: `${Math.random() * 40 + 60}%` }}
                  ></div>
                </div>
                <Button size="sm" className="text-xs h-7 px-3 gap-1" disabled={bot.status === "Paused"}>
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  {bot.status === "Active" ? "Running" : "Start"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
