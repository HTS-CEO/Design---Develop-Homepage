"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function MiningSection() {
  return (
    <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-border/50">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Mining Operations
          </h3>
          <p className="text-xs text-muted-foreground mt-1">Active rigs & rewards</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-muted/30 rounded-lg border border-border/30">
            <p className="text-xs text-muted-foreground mb-1">Hash Rate</p>
            <p className="text-lg font-bold">2.45 TH/s</p>
            <p className="text-xs text-accent mt-1">↑ 12% today</p>
          </div>
          <div className="p-3 bg-muted/30 rounded-lg border border-border/30">
            <p className="text-xs text-muted-foreground mb-1">Uptime</p>
            <p className="text-lg font-bold">99.8%</p>
            <p className="text-xs text-accent mt-1">Excellent</p>
          </div>
          <div className="p-3 bg-muted/30 rounded-lg border border-border/30">
            <p className="text-xs text-muted-foreground mb-1">Daily Reward</p>
            <p className="text-lg font-bold">0.0245 BTC</p>
            <p className="text-xs text-accent mt-1">≈ $1,058</p>
          </div>
          <div className="p-3 bg-muted/30 rounded-lg border border-border/30">
            <p className="text-xs text-muted-foreground mb-1">Est. Monthly</p>
            <p className="text-lg font-bold">0.735 BTC</p>
            <p className="text-xs text-accent mt-1">≈ $31,740</p>
          </div>
        </div>

        {/* Active Rigs */}
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">Active Rigs</h4>
          <div className="space-y-2">
            {[
              { name: "Rig #1", power: "1200W", temp: "62°C" },
              { name: "Rig #2", power: "1200W", temp: "58°C" },
              { name: "Rig #3", power: "1100W", temp: "65°C" },
            ].map((rig, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between text-xs p-2 bg-muted/20 rounded border border-border/30"
              >
                <span className="font-medium">{rig.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    {rig.power}
                  </span>
                  <span className="text-muted-foreground flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {rig.temp}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-2">
          <Button className="w-full text-xs h-8">Buy Mining Machine</Button>
          <Button variant="outline" className="w-full text-xs h-8 bg-transparent">
            Invest in Pool
          </Button>
        </div>
      </div>
    </Card>
  )
}
