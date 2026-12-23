export type CaseStudy = {
  slug: string
  label: string
  situation: string
  challenge: string
  solution: string
  result: string
  /** Concrete onderdelen die we bouwden. */
  features: string[]
  problem: string
  tags: string[]
}

export const cases: CaseStudy[] = [
  {
    slug: 'sonilux',
    label: 'Klant: Sonilux Verhuur',
    situation:
      'Sonilux verhuurt LED-meubilair, verlichting en eventmaterialen in Limburg, voor feesten, bruiloften, beurzen en festivals. De oude website was verouderd en leverde nauwelijks aanvragen op.',
    challenge:
      'Bezoekers vonden niet snel wat ze zochten, en het aanbod aanpassen kostte veel moeite. Sonilux wilde bovendien aanvragen via WhatsApp kunnen ontvangen, zonder elk gesprek zelf te hoeven voeren.',
    solution:
      'Een nieuwe website met productcatalogus en offerteformulier, een eigen beheeromgeving, en een AI-assistent die via WhatsApp vragen beantwoordt en aanvragen verzamelt.',
    result:
      'Klanten kunnen dag en nacht een aanvraag doen, via de website of WhatsApp. Sonilux houdt het aanbod zelf actueel en beslist zelf over elke aanvraag.',
    features: [
      'Productcatalogus met offerteformulier',
      'Zelf producten en categorieën beheren',
      'WhatsApp-assistent die vragen beantwoordt en producten voorstelt',
      'Verzamelt datum, locatie, aantal gasten en wensen',
      'Melding bij elke nieuwe aanvraag',
      'Prijsvragen gaan altijd naar een mens',
    ],
    problem:
      'Een verouderde website die nauwelijks aanvragen opleverde en lastig bij te werken was.',
    tags: ['Websites', 'AI-chatbots', 'Maatwerk software'],
  },
]
