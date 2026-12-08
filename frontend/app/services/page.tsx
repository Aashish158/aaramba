import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { Aurora } from "@/components/aurora";
import { Section, Pill, StatCard, FeatureCard, Testimonial, Steps, CTABand, Bento, AreaChart, Newsletter, Badge, Callout, Accordion, FAQ, Tabs, Timeline, PricingTable, LogoCloud, StatBand, TeamGrid, FeatureSplit, Gallery, Rating, Progress, Breadcrumbs, Avatar, AvatarGroup } from "@/components/ui";

export const metadata: Metadata = site.meta({ title: "Services", path: "/services", description: "What LSStudio can do for you — from strategy to launch." });

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Aurora />
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Pill>Services</Pill>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">What we <span className="gradient-text">do</span></h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">End-to-end help — from the first sketch to a product your customers love.</p>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: "🎯", title: "Strategy", desc: "Positioning, roadmaps and the plan to get there." },
            { icon: "🎨", title: "Design", desc: "Brand, UX and interfaces people enjoy using." },
            { icon: "🛠️", title: "Development", desc: "Fast, accessible, maintainable web and mobile apps." },
            { icon: "🚀", title: "Launch", desc: "Ship with confidence — SEO, analytics and monitoring." },
            { icon: "📈", title: "Growth", desc: "Experiments and optimization that move the numbers." },
            { icon: "🤝", title: "Support", desc: "Ongoing care so your product keeps getting better." },
          ].map((s) => (
            <FeatureCard key={s.title} icon={s.icon} title={s.title} desc={s.desc} />
          ))}
        </div>
      </section>
      <section className="px-6 pb-8">
        <Testimonial quote="They shipped faster than we thought possible — and it looked incredible." author="Jordan Ellis" role="Founder, Northwind" />
      </section>
      <CTABand title="Have a project in mind?" subtitle="Tell us what you're building and we'll take it from there." ctaLabel="Start a conversation" ctaHref="/contact" />
    </main>
  );
}
