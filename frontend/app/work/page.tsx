import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { Aurora } from "@/components/aurora";
import { Section, Pill, StatCard, FeatureCard, Testimonial, Steps, CTABand, Bento, AreaChart, Newsletter, Badge, Callout, Accordion, FAQ, Tabs, Timeline, PricingTable, LogoCloud, StatBand, TeamGrid, FeatureSplit, Gallery, Rating, Progress, Breadcrumbs, Avatar, AvatarGroup } from "@/components/ui";

export const metadata: Metadata = site.meta({ title: "Work", path: "/work", description: "Selected work from LSStudio." });

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <Aurora />
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Pill>Case studies</Pill>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Work that <span className="gradient-text">performs</span></h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">A few recent projects and the outcomes they drove.</p>
      </section>
      <Section className="pt-0">
        <FeatureSplit eyebrow="How we work" title="Outcomes, not just output" desc="We measure success by the numbers that move your business." bullets={["Discovery-led, evidence-based","Ship weekly, learn faster","Own the result together"]} media={<div className="grid h-52 place-items-center text-7xl">📊</div>} />
      </Section>
      <Section className="pt-0"><StatBand stats={[{"value":"10k+","label":"Monthly visitors"},{"value":"99.9%","label":"Uptime"},{"value":"4.9★","label":"Average rating"},{"value":"<1s","label":"Load time"}]} /></Section>
      <Section eyebrow="Highlights" title="What you get" className="pt-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[{"icon":"🛒","title":"Northwind Commerce","desc":"+38% conversion after a full storefront rebuild."},{"icon":"🏦","title":"Globex Fintech","desc":"Onboarding time cut from 9 minutes to under 2."},{"icon":"🎓","title":"Initech Learning","desc":"2.4× course completions with a redesigned LMS."},{"icon":"🚚","title":"Umbrella Logistics","desc":"Real-time tracking that cut support tickets 45%."},{"icon":"🏥","title":"Soylent Health","desc":"HIPAA-ready portal shipped in eight weeks."},{"icon":"📱","title":"Hooli Mobile","desc":"A 4.9★ app rebuilt from the ground up."}].map((f) => <FeatureCard key={f.title} icon={f.icon} title={f.title} desc={f.desc} />)}
        </div>
      </Section>
      <Section eyebrow="Loved by teams" title="Don't just take our word for it" className="pt-0">
        <div className="grid gap-6 md:grid-cols-3">
          <Testimonial quote={"Working with LSStudio was the smoothest launch we've had — everything just worked."} author={"Sam Rivera"} role={"Product Lead"} />
          <Testimonial quote={"Fast, polished and genuinely easy to build on. Highly recommend."} author={"Jordan Ellis"} role={"Founder"} />
          <Testimonial quote={"The attention to detail shows on every single page."} author={"Priya Nair"} role={"Design Director"} />
        </div>
      </Section>
      <CTABand title="Have a project in mind?" subtitle="Tell us the outcome you're after — we'll map the path." ctaLabel="Start a project" ctaHref="/contact" />
    </main>
  );
}
