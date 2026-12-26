"use client"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { usePublicSiteConfig } from "@/hooks/api"
import { defaultHomeHighlights, HOME_HIGHLIGHTS_KEY, type HomeHighlights } from "@/config/homeHighlights"

export function WhyChooseUsSection() {
  const { configs, isLoading } = usePublicSiteConfig()
  const content: HomeHighlights = { ...defaultHomeHighlights, ...configs?.[HOME_HIGHLIGHTS_KEY] }

  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      {/* Hidden until loaded so outdated default values never flash */}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 transition-opacity duration-300 ${isLoading ? "opacity-0" : "opacity-100"}`}>
        {/* Section Header */}
        <div className="mb-12">
          <span className="text-yellow-500 font-semibold uppercase tracking-wider text-sm mb-3 block">
            {content.eyebrow}
          </span>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
              {content.title}
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              {content.description}
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {content.stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center">
              <p className="text-4xl lg:text-5xl font-bold text-yellow-500 mb-2">{stat.value}</p>
              <p className="text-slate-600 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <Link 
            href="/about" 
            className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-semibold px-8 py-4 rounded-lg transition-colors"
          >
            Learn More About Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
