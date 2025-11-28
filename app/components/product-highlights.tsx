"use client"
import { Zap, Shield, Rocket } from "lucide-react"
import type React from "react"

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: <Zap className="h-8 w-8 text-blue-500" />,
    title: "Lightning Fast Performance",
    description: "Optimized for speed with instant load times and seamless interactions that keep your users engaged.",
  },
  {
    icon: <Shield className="h-8 w-8 text-blue-500" />,
    title: "Enterprise Security",
    description: "Bank-level security standards with end-to-end encryption and advanced threat protection built-in.",
  },
  {
    icon: <Rocket className="h-8 w-8 text-blue-500" />,
    title: "Scale Without Limits",
    description: "Handle millions of users without breaking a sweat. Scales automatically as your business grows.",
  },
]

export function ProductHighlights() {
  return (
    <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Grid background effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance">
            Powerful features built for scale
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto text-balance">
            Everything you need to build, deploy, and scale modern applications with confidence
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative group p-8 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-300"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-blue-500/5 group-hover:to-blue-500/0 transition-all duration-300" />

              {/* Card content */}
              <div className="relative space-y-4">
                {/* Icon container */}
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  {feature.icon}
                </div>

                {/* Title and description */}
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
