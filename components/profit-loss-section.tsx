"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const profitData = [
  { date: "Mon", profit: 2400 },
  { date: "Tue", profit: 1398 },
  { date: "Wed", profit: 9800 },
  { date: "Thu", profit: 3908 },
  { date: "Fri", profit: 4800 },
  { date: "Sat", profit: 3800 },
  { date: "Sun", profit: 4300 },
]

const portfolioData = [
  { name: "Crypto", value: 45 },
  { name: "Forex", value: 25 },
  { name: "AI Bots", value: 20 },
  { name: "Mining", value: 10 },
]

const COLORS = ["#8B5CF6", "#06B6D4", "#10B981", "#F59E0B"]

export default function ProfitLossSection() {
  const [timeframe, setTimeframe] = useState("week")
  const [chartType, setChartType] = useState("line")

  const maxProfit = Math.max(...profitData.map((d) => d.profit))

  return (
    <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-border/50">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">Profit & Loss</h3>
            <p className="text-sm text-muted-foreground mt-1">Performance overview</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {["Today", "Week", "Month", "Custom"].map((period) => (
              <Button
                key={period}
                size="sm"
                variant={timeframe === period.toLowerCase() ? "default" : "outline"}
                className="text-xs h-8"
                onClick={() => setTimeframe(period.toLowerCase())}
              >
                {period}
              </Button>
            ))}
          </div>
        </div>

        {/* Activity Filters */}
        <div className="flex flex-wrap gap-2">
          {["Trading", "AI", "Mining"].map((activity) => (
            <Button
              key={activity}
              size="sm"
              variant="outline"
              className="text-xs h-8 border-border/50 hover:border-primary/50 bg-transparent"
            >
              {activity}
            </Button>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Chart */}
          <div className="lg:col-span-2 bg-muted/20 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold">Performance Chart</h4>
              <div className="flex gap-2">
                <button
                  onClick={() => setChartType("line")}
                  className={`text-xs px-2 py-1 rounded transition-colors ${
                    chartType === "line"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Line
                </button>
                <button
                  onClick={() => setChartType("bar")}
                  className={`text-xs px-2 py-1 rounded transition-colors ${
                    chartType === "bar"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Bar
                </button>
              </div>
            </div>

            {/* Simple Bar Chart */}
            <div className="h-64 flex items-end justify-around gap-2 px-4 py-8">
              {profitData.map((data, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2 flex-1">
                  <div
                    className="w-full bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all duration-300 hover:opacity-80"
                    style={{ height: `${(data.profit / maxProfit) * 100}%` }}
                  ></div>
                  <span className="text-xs text-muted-foreground">{data.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio Allocation */}
          <div className="bg-muted/20 rounded-lg p-4 flex flex-col items-center justify-center">
            <h4 className="text-sm font-semibold mb-6">Portfolio Allocation</h4>
            <div className="w-32 h-32 rounded-full relative flex items-center justify-center mb-6">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                {
                  portfolioData.reduce(
                    (acc, item, idx) => {
                      const startAngle = acc.angle
                      const sliceAngle = (item.value / 100) * 360
                      const endAngle = startAngle + sliceAngle

                      const startRad = (startAngle * Math.PI) / 180
                      const endRad = (endAngle * Math.PI) / 180

                      const x1 = 50 + 40 * Math.cos(startRad)
                      const y1 = 50 + 40 * Math.sin(startRad)
                      const x2 = 50 + 40 * Math.cos(endRad)
                      const y2 = 50 + 40 * Math.sin(endRad)

                      const largeArc = sliceAngle > 180 ? 1 : 0

                      const path = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`

                      acc.paths.push(<path key={idx} d={path} fill={COLORS[idx]} opacity="0.8" />)

                      return { angle: endAngle, paths: acc.paths }
                    },
                    { angle: 0, paths: [] },
                  ).paths
                }
              </svg>
              <div className="absolute text-center">
                <div className="text-2xl font-bold">100%</div>
              </div>
            </div>
            <div className="space-y-2 text-xs w-full">
              {portfolioData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
