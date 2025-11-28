"use client"

import { Check } from "lucide-react"
import { Button } from "./ui/button"

interface PricingTier {
  name: string
  price: number
  description: string
  features: string[]
  cta: string
  highlighted?: boolean
}

const pricingTiers: PricingTier[] = [
  {
    name: "Basic",
    price: 29,
    description: "Perfect for getting started",
    features: [
      "Up to 10,000 API calls/month",
      "Basic analytics dashboard",
      "Email support",
      "Single project",
      "Community access",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: 99,
    description: "For growing teams",
    features: [
      "Up to 100,000 API calls/month",
      "Advanced analytics & insights",
      "Priority email support",
      "Up to 5 projects",
      "Custom integrations",
      "Team collaboration",
      "API webhooks",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Premium",
    price: 299,
    description: "For enterprise scale",
    features: [
      "Unlimited API calls",
      "Real-time analytics",
      "24/7 phone & email support",
      "Unlimited projects",
      "Custom development",
      "Advanced security features",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
  },
]

export function PricingSection() {
  return (
    <section className="relative min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20">
      {/* Grid background effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-0 right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-full mx-auto">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span className="text-sm text-slate-300 font-medium">Flexible Pricing Plans</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
            Simple, transparent pricing
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto text-balance">
            Choose the perfect plan for your needs. Always flexible to scale as you grow.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl border transition-all duration-300 overflow-hidden ${
                tier.highlighted
                  ? "border-blue-500/50 bg-gradient-to-b from-slate-800/80 to-slate-900/80 shadow-xl shadow-blue-500/20 scale-105 lg:scale-105"
                  : "border-slate-700/50 bg-slate-800/40 hover:border-slate-600/80 hover:bg-slate-800/60"
              }`}
            >
              {/* Glow effect for highlighted card */}
              {tier.highlighted && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              )}

              <div className="relative p-8 flex flex-col h-full">
                {/* Popular Badge */}
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="px-3 py-1 bg-blue-500/90 text-white text-xs font-semibold rounded-full">
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Tier Info */}
                <div className="space-y-2 mb-8">
                  <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                  <p className="text-sm text-slate-400">{tier.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-white">${tier.price}</span>
                    <span className="text-slate-400">/month</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-2">Billed monthly. Cancel anytime.</p>
                </div>

                {/* CTA Button */}
                <div className="mb-8">
                  <Button
                    className={`w-full rounded-lg font-semibold transition-all duration-300 ${
                      tier.highlighted
                        ? "bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-500/30"
                        : "bg-slate-700 text-white hover:bg-slate-600 border border-slate-600"
                    }`}
                  >
                    {tier.cta}
                  </Button>
                </div>

                {/* Features List */}
                <div className="space-y-4 flex-1">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Features</p>
                  <ul className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex gap-3 items-start group/item">
                        <div className="flex-shrink-0 mt-1">
                          <Check className="h-4 w-4 text-blue-400 group-hover/item:text-blue-300 transition-colors" />
                        </div>
                        <span className="text-sm text-slate-300 group-hover/item:text-slate-200 transition-colors">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Border glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <div className="mt-16 text-center">
          <p className="text-slate-400">
            All plans include a 14-day free trial.{" "}
            <button className="text-blue-400 hover:text-blue-300 transition-colors font-medium">
              No credit card required.
            </button>
          </p>
        </div>
      </div>
    </section>
  )
}
