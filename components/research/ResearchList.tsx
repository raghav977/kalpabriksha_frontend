"use client"
import { ExternalLink } from "lucide-react"
import { usePublicResearch } from "@/hooks/api"
import type { Research } from "@/lib/api"
import { getMediaUrl } from "@/utils/helper"

function ResearchCard({ item }: { item: Research }) {
  const isFull = item.imageDisplay === "full"

  return (
    <article
      className={`flex flex-col bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden ${
        isFull ? "md:col-span-2 lg:col-span-3" : ""
      }`}
    >
      {item.image && (
        <img
          src={getMediaUrl(item.image)}
          alt={item.title}
          className={isFull ? "w-full h-auto" : "w-full h-52 object-cover"}
        />
      )}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
        <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">{item.summary}</p>
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto pt-5 inline-flex items-center gap-2 font-semibold text-yellow-600 hover:text-yellow-700 transition-colors"
          >
            View Research
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>
    </article>
  )
}

export function ResearchList() {
  const { data: research = [] } = usePublicResearch()

  // Nothing published yet: leave the section out
  if (research.length === 0) return null

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-yellow-600 font-semibold uppercase tracking-wider text-sm">Our Work</span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3">Published Research</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {research.map((item) => (
            <ResearchCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
