"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const feedPosts = [
  {
    id: 1,
    author: "Alex Trader",
    handle: "@alextrader",
    avatar: "AT",
    timestamp: "2h ago",
    content: "Just hit 50% ROI on my AI bot strategy! The market conditions are perfect for momentum trading.",
    likes: 234,
    comments: 45,
    shares: 12,
    liked: false,
    roi: "+50%",
  },
  {
    id: 2,
    author: "Sarah Mining",
    handle: "@sarahmining",
    avatar: "SM",
    timestamp: "4h ago",
    content: "Mining rewards are up 15% this week. Hash rate optimization is key to maximizing profits.",
    likes: 189,
    comments: 32,
    shares: 8,
    liked: false,
    roi: "+15%",
  },
  {
    id: 3,
    author: "Crypto Insights",
    handle: "@cryptoinsights",
    avatar: "CI",
    timestamp: "6h ago",
    content: "BTC breaking resistance at $43K. Watch for potential breakout in the next 24 hours.",
    likes: 456,
    comments: 78,
    shares: 34,
    liked: false,
    roi: "Watch",
  },
]

export default function SocialFeed() {
  return (
    <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-border/50">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">Trading Insights</h3>
            <p className="text-sm text-muted-foreground mt-1">Community posts & market updates</p>
          </div>
          <Button size="sm" className="text-xs h-8">
            View All
          </Button>
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {feedPosts.map((post) => (
            <div
              key={post.id}
              className="p-4 bg-muted/20 rounded-lg border border-border/30 hover:border-primary/30 transition-all duration-300 group"
            >
              {/* Post Header */}
              <div className="flex items-start gap-3 mb-3">
                <Avatar className="w-10 h-10 bg-gradient-to-br from-primary to-secondary">
                  <AvatarFallback className="text-xs font-bold text-white">{post.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{post.author}</span>
                    <span className="text-xs text-muted-foreground">{post.handle}</span>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                  </div>
                  {post.roi !== "Watch" && (
                    <div className="flex items-center gap-1 mt-1">
                      <svg className="w-3 h-3 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 16V4m0 0L3 8m4-4l4 4"
                        />
                      </svg>
                      <span className="text-xs font-semibold text-accent">{post.roi}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Post Content */}
              <p className="text-sm text-foreground/90 mb-4 leading-relaxed">{post.content}</p>

              {/* Post Actions */}
              <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border/20">
                <button className="flex items-center gap-2 hover:text-accent transition-colors group/btn">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  <span className="group-hover/btn:text-accent">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-secondary transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                  <span>{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 hover:text-primary transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.684 13.342C9.589 12.938 10 12.502 10 12c0-.502-.411-.938-1.316-1.342m0 2.684a3 3 0 110-2.684m9.108-3.342C15.411 5.938 15 5.502 15 5c0-.502.411-.938 1.316-1.342m0 2.684a3 3 0 11 0-2.684m0 0h.01"
                    />
                  </svg>
                  <span>{post.shares}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
