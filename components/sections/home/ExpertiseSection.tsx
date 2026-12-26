import Link from "next/link"
import { CloudSun, Droplets, Handshake, HeartHandshake, Mic, Mountain } from "lucide-react"

const areas = [
  {
    icon: CloudSun,
    title: "Climate Change & Sustainability",
    text: "Climate-resilient hydraulic structures, nature-based slope and river stabilization, and sustainable construction practices.",
    href: "/research",
    link: "See our research",
  },
  {
    icon: Droplets,
    title: "Hydrology & Water Resources",
    text: "Catchment assessment, hydrological modelling, flood estimation and water resource studies for river basins in Nepal.",
    href: "/services",
    link: "See our services",
  },
  {
    icon: Mountain,
    title: "Geology & Hydrogeology",
    text: "Engineering geological mapping, slope stability, subsurface investigation and hydrogeology for infrastructure projects.",
    href: "/services",
    link: "See our services",
  },
  {
    icon: Mic,
    title: "Conferences & Seminars",
    text: "We take part in engineering conferences, seminars and workshops to share research and field experience.",
    href: "/events",
    link: "See our events",
  },
  {
    icon: HeartHandshake,
    title: "Research Sponsorship",
    text: "We sponsor conference registration and support technical papers for selected research proposals.",
    href: "/research",
    link: "Submit a proposal",
  },
  {
    icon: Handshake,
    title: "Partners",
    text: "We welcome engineering firms, universities and development organizations as partners on energy and water projects.",
    href: "/contact?type=partner",
    link: "Become a partner",
  },
]

export function ExpertiseSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight max-w-3xl mb-12">
          Water, earth and climate expertise in Nepal
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {areas.map(({ icon: Icon, title, text, href, link }) => (
            <div key={title} className="border-t-2 border-yellow-400 pt-6">
              <Icon className="w-7 h-7 text-slate-900 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
              <p className="text-slate-600 leading-relaxed mb-4">{text}</p>
              <Link href={href} className="font-semibold text-slate-900 underline decoration-yellow-400 decoration-2 underline-offset-4 hover:decoration-slate-900">
                {link}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
