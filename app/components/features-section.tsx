"use client"

import { Zap, Shield, Rocket, BarChart3 } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance with cutting-edge infrastructure and edge computing for instant load times.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security with end-to-end encryption and compliance with industry standards.",
    },
    {
      icon: Rocket,
      title: "Deploy Instantly",
      description: "Push to production in seconds with automatic deployments and zero-downtime updates.",
    },
    {
      icon: BarChart3,
      title: "Analytics Included",
      description: "Real-time insights and detailed analytics to track performance and user behavior.",
    },
  ]

  return (
    <section className="w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-20 px-4 sm:px-6 lg:px-8">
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

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white text-balance leading-tight">
            Powerful Features
          </h2>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto text-balance">
            Everything you need to build, deploy, and scale modern web applications with confidence.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const IconComponent = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative rounded-lg border border-slate-700 bg-slate-800/50 p-6 hover:border-blue-500/50 hover:bg-slate-800/80 transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-4 inline-flex rounded-lg bg-blue-500/10 p-3 group-hover:bg-blue-500/20 transition-colors">
                  <IconComponent className="h-6 w-6 text-blue-400" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>

                {/* Description */}
                <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>

                {/* Decorative border gradient on hover */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-blue-500/0 pointer-events-none transition-all duration-300" />
              </div>
            )
          })}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-slate-500/5 rounded-full blur-3xl -z-10 animate-pulse" />
    </section>
  )
}
