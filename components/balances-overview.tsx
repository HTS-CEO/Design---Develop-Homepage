"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { JSX } from "react"

const balances = [
  {
    title: "Main Balance",
    value: "$24,580.50",
    change: "+12.5%",
    isPositive: true,
    icon: "wallet",
    color: "from-primary to-secondary",
  },
  {
    title: "Trading Balance",
    value: "$8,920.30",
    change: "+8.2%",
    isPositive: true,
    icon: "chart",
    color: "from-secondary to-accent",
  },
  {
    title: "AI Trading Balance",
    value: "$5,450.75",
    change: "+15.8%",
    isPositive: true,
    icon: "zap",
    color: "from-accent to-primary",
  },
  {
    title: "Mining Balance",
    value: "$3,210.20",
    change: "+4.3%",
    isPositive: true,
    icon: "pickaxe",
    color: "from-primary to-accent",
  },
]

const IconSVG = ({ name, size = 24 }: { name: string; size?: number }) => {
  const iconMap: Record<string, JSX.Element> = {
    wallet: (
      <svg width={size} height={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V5a3 3 0 00-3-3H6a3 3 0 00-3 3v11a3 3 0 003 3z"
        />
      </svg>
    ),
    chart: (
      <svg width={size} height={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    zap: (
      <svg width={size} height={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    pickaxe: (
      <svg width={size} height={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    ),
  }
  return <span className="text-primary">{iconMap[name] || iconMap.wallet}</span>
}

export default function BalancesOverview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Portfolio Overview</h2>
        <span className="text-sm text-muted-foreground">Total: $42,161.75</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {balances.map((balance, idx) => (
          <Card
            key={idx}
            className="p-6 bg-gradient-to-br from-card to-card/50 border-border/50 hover:border-primary/50 transition-all duration-300 group cursor-pointer"
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">{balance.title}</p>
                  <p className="text-2xl font-bold mt-1">{balance.value}</p>
                </div>
                <IconSVG name={balance.icon} size={24} />
              </div>

              {/* Change Indicator */}
              <div className="flex items-center gap-2">
                {balance.isPositive ? (
                  <>
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4" />
                    </svg>
                    <span className="text-sm font-semibold text-accent">{balance.change}</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                    <span className="text-sm font-semibold text-destructive">{balance.change}</span>
                  </>
                )}
              </div>

              {/* Mini Chart Placeholder */}
              <div className="h-12 bg-muted/30 rounded-lg flex items-end justify-around px-2 py-2 gap-1">
                {[40, 60, 45, 70, 55, 80, 65].map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-sm opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ height: `${height}%` }}
                  ></div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 text-xs h-8 border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent"
                >
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19v-7m0 0V5m0 7H5m7 0h7"
                    />
                  </svg>
                  Deposit
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 text-xs h-8 border-secondary/30 hover:border-secondary hover:bg-secondary/10 bg-transparent"
                >
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v7m0 0v7m0-7H5m7 0h7" />
                  </svg>
                  Withdraw
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
