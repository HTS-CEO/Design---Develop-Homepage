"use client"

import { Card } from "@/components/ui/card"
import type React from "react" // Import React to declare JSX

const securityFeatures = [
  {
    icon: "shield",
    title: "KYC/AML Compliant",
    description: "Full regulatory compliance",
  },
  {
    icon: "lock",
    title: "Cold Wallet Custody",
    description: "Military-grade security",
  },
  {
    icon: "zap",
    title: "Insurance Protection",
    description: "Up to $10M coverage",
  },
  {
    icon: "check",
    title: "Real-Time Auditing",
    description: "Transparent operations",
  },
]

const IconSVG = ({ name }: { name: string }) => {
  const iconMap: Record<string, React.JSX.Element> = {
    // Declare JSX type from React
    shield: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m7.784-4.817a.5.5 0 00-.596-.736A9 9 0 1021 12a.5.5 0 00.737.596"
        />
      </svg>
    ),
    lock: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
    zap: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    check: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  }
  return <span className="text-primary">{iconMap[name] || iconMap.shield}</span>
}

export default function SecurityTrust() {
  return (
    <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-border/50">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h3 className="text-xl font-bold">Security & Trust</h3>
          <p className="text-sm text-muted-foreground mt-1">Enterprise-grade protection</p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {securityFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="p-4 bg-muted/20 rounded-lg border border-border/30 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                  <IconSVG name={feature.icon} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{feature.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
