import type { Metadata } from "next";
import Link from "next/link";
import { igniteWhy, igniteFees } from "@/lib/data";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import FeeTable from "@/components/FeeTable";
import OnlineSection from "@/components/OnlineSection";
import CTABand from "@/components/CTABand";
import IconCircle from "@/components/IconCircle";
import Icon, { type IconName } from "@/components/Icon";

export const metadata: Metadata = {
  title: "Edu Ignite & Ignite+ (Grades 9–10) — JEE/NEET Foundation Program",
  description:
    "Edu Ignite: Classroom & Integrated JEE/NEET foundation program for Grade 9 & 10. Edu Ignite (Hybrid) ₹65,000, Ignite Online ₹45,000 all-inclusive, or Ignite+ (Integrated) on enquiry. Installments available. Medavakkam & Kelambakkam campuses.",
};

const whyIcons: IconName[] = ["cap", "layers", "globe", "notes", "pin", "handshake"];
const whyTones = ["royal", "gold", "royal", "crimson", "gold", "royal"] as const;

export default function EduIgnitePage() {
  return (
    <>
      <PageHero
        eyebrow="Grades 9–10"
        title={
          <>
            Edu Ignite <span className="hl-gold">&amp; Ignite+</span>
          </>
        }
        tagline="Classroom & Integrated JEE / NEET foundation for Grade 9 & 10"
        subtitle="The head start that compounds. Begin building real JEE/NEET foundations in Class IX — while Board preparation and competitive prep move together, not against each other."
      >
        <Link href="/admissions" className="btn btn-gold">
          Book Free Counselling
        </Link>
        <a href="#online" className="btn btn-ghost">
          Ignite Online <Icon name="arrow" size={18} />
        </a>
      </PageHero>

      {/* Why start in IX */}
      <section className="section">
        <div className="container-x">
          <SectionHeading
            center
            eyebrow="The Edu Ignite Program"
            title="What Edu Ignite gives Grade 9 &amp; 10"
            intro="Classroom and Integrated JEE/NEET foundation preparation, available across two campuses in the mode that fits your child."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {igniteWhy.map((w, i) => (
              <Reveal key={w.title} delay={i * 70} className="h-full">
                <div className="card card-hover h-full p-6">
                  <IconCircle name={whyIcons[i]} tone={whyTones[i]} />
                  <h3 className="mt-4 text-[1.12rem]">{w.title}</h3>
                  <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Fees */}
      <section id="fees" className="section bg-sky scroll-mt-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Program Availability, Location & Fee"
            title="Edu Ignite fees (9–10)"
            intro="Each delivery mode is a tier of the program: Ignite Online (live streaming), Edu Ignite (Hybrid — Sunday offline plus weekday online at Vista Billabong, Medavakkam) and Ignite+ (Integrated, within school hours at Vista Billabong, Medavakkam or BHIS Kelambakkam). Installments available."
          />
          <div className="mt-8">
            <FeeTable fee={igniteFees} tutoringNote />
          </div>
        </div>
      </section>

      {/* ===== IGNITE ONLINE ===== */}
      <OnlineSection
        name="Edu Ignite Online"
        badge="Grades IX & X · Serious JEE | NEET Aspirants"
        sealSrc="/seal-45.png"
        sealAmount="45 Thousand"
      />

      <CTABand
        title="Ignite the JEE/NEET journey early"
        text="Book a free counselling session and lock in a two-year foundation advantage for Grade 9 or 10."
      />
    </>
  );
}
