import type { Metadata } from 'next'
import {
  Compass,
  MessagesSquare,
  Wrench,
  HeartHandshake,
  CheckCircle2,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { CtaSection } from '@/components/cta-section'
import { TeamCard } from '@/components/team-card'
import { team } from '@/lib/team'

export const metadata: Metadata = {
  title: 'Over ons — Slimmer werken met IT en AI',
  description:
    'Maak kennis met Andy Ermers en Jim Ladeur, de oprichters van SummaOps. Samen helpen ze MKB-bedrijven in de regio Parkstad slimmer werken met praktische IT- en AI-oplossingen.',
}

const values = [
  {
    icon: Wrench,
    title: 'Praktisch toepasbaar',
    text: 'We bouwen oplossingen die je morgen al gebruikt — geen experimenten, maar techniek die direct waarde levert in je dagelijkse werk.',
  },
  {
    icon: MessagesSquare,
    title: 'Begrijpelijke communicatie',
    text: 'Geen jargon of vage beloftes. We leggen helder uit wat we doen, waarom, en wat het je oplevert.',
  },
  {
    icon: Compass,
    title: 'Passend bij je praktijk',
    text: 'We verdiepen ons in hoe jouw bedrijf werkt, zodat elke oplossing aansluit op de realiteit van alledag.',
  },
  {
    icon: HeartHandshake,
    title: 'Partner voor de lange termijn',
    text: 'Wat we bouwen, draait zonder veel onderhoud. Heb je later vragen of nieuwe wensen, dan zijn we gewoon bereikbaar.',
  },
]

export default function OverOnsPage() {
  return (
    <main>
      <PageHero
        label="Over ons"
        title={
          <>
            We maken slim werken{' '}
            <span className="text-gradient">toegankelijk voor het MKB</span>
          </>
        }
        description="SummaOps helpt ondernemers slimmer werken met moderne IT- en AI-oplossingen. Niet de techniek staat centraal, maar wat het jou oplevert: meer tijd en minder handmatig werk."
      />

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="space-y-5 text-pretty leading-relaxed text-muted-foreground">
              <p className="text-lg text-foreground">
                Minder handwerk, meer ondernemen: wij automatiseren wat
                ondernemers tegenhoudt.
              </p>
              <p>
                Andy Ermers en Jim Ladeur leerden elkaar kennen op de werkvloer.
                Ze zagen al snel wat de ander kon, en ontdekten dat ze dezelfde
                kijk hadden op het MKB: er liggen enorm veel kansen, maar veel
                bedrijven worstelen met hoe ze die moeten pakken. AI is overal,
                maar weinig ondernemers weten hoe ze het echt inzetten.
              </p>
              <p>
                Daarom richtten ze in juli 2026 SummaOps op. De naam zegt waar we
                voor gaan: <em>summa</em> staat voor het beste, <em>ops</em> voor
                operations. Wij willen bedrijven de best mogelijke operations
                geven, met IT en AI die het werk makkelijker maakt in plaats van
                ingewikkelder.
              </p>
              <p>
                Andy en Jim runnen SummaOps als gelijkwaardige partners, 50/50.
                Andy is verantwoordelijk voor de techniek, Jim voor de strategie
                en de operatie. De koers bepalen ze samen.
              </p>
              <p>
                We werken grotendeels online, en komen graag langs als dat beter
                werkt. We richten ons op MKB-bedrijven in de regio Parkstad.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { k: 'Opgericht', v: 'Juli 2026' },
                { k: 'Oprichters', v: 'Andy & Jim' },
                { k: 'Werkwijze', v: 'Online én op locatie' },
                { k: 'Onze regio', v: 'Parkstad' },
              ].map((item, i) => (
                <div
                  key={item.k}
                  className={`rounded-2xl border border-border bg-card/60 p-6 ${
                    i % 2 === 1 ? 'sm:mt-8' : ''
                  }`}
                >
                  <p className="text-sm text-muted-foreground">{item.k}</p>
                  <p className="mt-2 text-xl font-semibold text-balance">
                    {item.v}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="team" className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              label="Het team"
              title="De mensen achter SummaOps"
              description="Samen bepalen we welke kansen er bij jouw bedrijf liggen. Daarna bouwen we het, en leggen we in gewone taal uit wat we doen."
            />
          </Reveal>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {team.map((member, i) => (
              <Reveal key={member.slug} delay={i * 80} className="h-full">
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              label="Waar we voor staan"
              title="De principes achter elk project"
            />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 80}>
                <div className="h-full rounded-2xl border border-border bg-card/50 p-7">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <v.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-8 sm:px-8">
        <Reveal className="mx-auto max-w-5xl">
          <div className="rounded-3xl border border-border bg-card/50 p-8 sm:p-12">
            <h2 className="text-2xl font-semibold tracking-tight text-balance">
              Voor wie we werken
            </h2>
            <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              MKB-bedrijven in de regio Parkstad: dienstverleners, verhuurbedrijven,
              productiebedrijven, winkels en andere ondernemers die slimmer willen
              werken — ongeacht of je net begint met digitaliseren of al een stap
              verder bent.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                'Dienstverleners',
                'Verhuurbedrijven',
                'Productiebedrijven',
                'Winkels & retail',
                'Lokale ondernemers',
                'Groeiende MKB-bedrijven',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <CtaSection />
    </main>
  )
}
