"use client"

import { ArrowRight, Play } from "lucide-react"
import { Button } from "../components/ui/button"

export function HeroSection() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4 sm:px-6 lg:px-8">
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

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 py-20 lg:py-0">
        {/* Badge */}
        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-full">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <span className="text-sm text-slate-300 font-medium">New Features Available</span>
        </div>

        {/* Main Heading */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight text-balance">
            Build the future of the web
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto text-balance">
            Create stunning, high-performance web applications with cutting-edge technology and best-in-class developer
            experience.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Button  className="bg-white text-slate-950 hover:bg-slate-100 rounded-full px-8 font-semibold">
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>

          <Button
           
            
            className="border-slate-700 text-white hover:bg-slate-800/50 rounded-full px-8 font-semibold bg-transparent"
          >
            <Play className="mr-2 h-4 w-4" />
            Watch Demo
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="pt-12 border-t border-slate-700">
          <p className="text-sm text-slate-400 mb-6">Trusted by leading companies</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {["Vercel", "Next.js", "React", "TypeScript"].map((tech) => (
              <div
                key={tech}
                className="text-slate-500 font-semibold text-sm hover:text-slate-400 transition-colors cursor-default"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
    </div>
  )
}
