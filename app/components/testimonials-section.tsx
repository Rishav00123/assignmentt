"use client"

import { Star } from "lucide-react"

interface Testimonial {
  id: number
  name: string
  role: string
  company: string
  feedback: string
  avatar: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Product Manager",
    company: "TechFlow",
    feedback:
      "This platform transformed how we build and deploy applications. The developer experience is unmatched, and our deployment times have been cut in half.",
    avatar: "SC",
  },
  {
    id: 2,
    name: "Marcus Rodriguez",
    role: "Lead Engineer",
    company: "DataScale",
    feedback:
      "The performance optimization features are incredible. We've seen 40% improvement in our load times since switching. Highly recommended for any scaling needs.",
    avatar: "MR",
  },
  {
    id: 3,
    name: "Emily Watson",
    role: "CTO",
    company: "InnovateLabs",
    feedback:
      "Integration was seamless and the support team is phenomenal. They helped us migrate our entire infrastructure in just two weeks without any downtime.",
    avatar: "EW",
  },
  {
    id: 4,
    name: "James Park",
    role: "Founder",
    company: "StartupXYZ",
    feedback:
      "Exactly what we needed to scale quickly. The documentation is clear, the API is intuitive, and the pricing is transparent. A game-changer for startups.",
    avatar: "JP",
  },
]

export function TestimonialsSection() {
  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-slate-950 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16 space-y-4">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-full">
            <span className="text-sm text-slate-300 font-medium">Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
            Trusted by industry leaders
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto text-balance">
            See how companies like yours are accelerating growth and innovation with our platform.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:border-slate-700 transition-all duration-300"
            >
              {/* Hover effect background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none" />

              {/* Content */}
              <div className="relative z-10 space-y-6">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-blue-500 text-blue-500" />
                  ))}
                </div>

                {/* Feedback */}
                <p className="text-slate-300 leading-relaxed text-base">{`"${testimonial.feedback}"`}</p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-slate-700 to-transparent" />

                {/* User Info */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-semibold text-white">{testimonial.avatar}</span>
                  </div>

                  {/* User Details */}
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white text-sm truncate">{testimonial.name}</h3>
                    <p className="text-slate-400 text-sm truncate">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
