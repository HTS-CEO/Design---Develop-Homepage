"use client"

import { useState } from "react"
import Header from "@/components/header"
import BalancesOverview from "@/components/balances-overview"
import ProfitLossSection from "@/components/profit-loss-section"
import SocialFeed from "@/components/social-feed"
import AIBotsPreview from "@/components/ai-bots-preview"
import MiningSection from "@/components/mining-section"
import SecurityTrust from "@/components/security-trust"
import Footer from "@/components/footer"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Balances Overview */}
        <section className="animate-slide-up">
          <BalancesOverview />
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profit & Loss + Social Feed */}
          <div className="lg:col-span-2 space-y-8">
            <section className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <ProfitLossSection />
            </section>

            <section className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <SocialFeed />
            </section>
          </div>

          {/* Right Column - AI Bots + Mining */}
          <div className="space-y-8">
            <section className="animate-slide-up" style={{ animationDelay: "0.15s" }}>
              <AIBotsPreview />
            </section>

            <section className="animate-slide-up" style={{ animationDelay: "0.25s" }}>
              <MiningSection />
            </section>
          </div>
        </div>

        {/* Security & Trust */}
        <section className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <SecurityTrust />
        </section>
      </main>

      <Footer />
    </div>
  )
}
