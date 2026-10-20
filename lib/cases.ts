export type CaseStudy = {
  slug: string
  /** 'klant' = echt project; 'voorbeeld' = illustratie van wat we kunnen bouwen. */
  kind: 'klant' | 'voorbeeld'
  label: string
  situation: string
  challenge: string
  solution: string
  result: string
  problem: string
  tags: string[]
}

export const cases: CaseStudy[] = [
  {
    slug: 'sonilux',
    kind: 'klant',
    label: 'Klant: Sonilux Verhuur',
    situation:
      'Sonilux verhuurt LED- en eventmaterialen in Limburg. De oude website was verouderd en leverde nauwelijks aanvragen op.',
    challenge:
      'Bezoekers vonden niet snel wat ze zochten en klikten weg zonder contact op te nemen. Het aanbod aanpassen kostte bovendien veel moeite.',
    solution:
      'We bouwden een volledig nieuwe, moderne website met een overzichtelijke productcatalogus en een eenvoudig offerteformulier. Via een eigen beheeromgeving past Sonilux producten en categorieën zelf aan.',
    result:
      'Een professionele, snelle website die past bij het bedrijf, waar bezoekers direct een offerte kunnen aanvragen. En een aanbod dat Sonilux zelf actueel houdt, zonder ons te hoeven bellen.',
    problem:
      'Een verouderde website die geen aanvragen opleverde en lastig bij te werken was.',
    tags: ['Websites', 'Maatwerk software'],
  },
  {
    slug: 'verhuurbedrijf',
    kind: 'voorbeeld',
    label: 'Voorbeeld: planning & facturatie',
    situation:
      'Een verhuurbedrijf beheert reserveringen, beschikbaarheid en facturatie grotendeels handmatig via losse bestanden en e-mail.',
    challenge:
      'Dubbele boekingen, onduidelijke beschikbaarheid en veel tijd kwijt aan administratie. Bij drukte ontstaan er fouten.',
    solution:
      'Een centraal verhuur- en planningssysteem met realtime beschikbaarheid, automatische bevestigingen en facturatie. Reserveringen lopen via één overzichtelijke omgeving.',
    result:
      'Minder handmatige administratie, geen dubbele boekingen en een team dat in één oogopslag ziet wat er beschikbaar is.',
    problem:
      'Reserveringen en facturatie lopen handmatig via losse bestanden, met dubbele boekingen tot gevolg.',
    tags: ['Maatwerk software', 'Procesautomatisering'],
  },
  {
    slug: 'dienstverlener',
    kind: 'voorbeeld',
    label: 'Voorbeeld: slimme assistent',
    situation:
      'Een dienstverlener krijgt dagelijks veel dezelfde vragen binnen en verwerkt aanvragen volledig met de hand.',
    challenge:
      'Klanten wachten lang op antwoord en het team verliest veel tijd aan herhalend mailverkeer en het overtypen van gegevens.',
    solution:
      'Een slimme assistent op de website die veelgestelde vragen direct beantwoordt en aanvragen automatisch verzamelt en doorzet naar het juiste systeem.',
    result:
      'Snellere reacties naar klanten, minder herhalend werk en aanvragen die netjes en compleet binnenkomen.',
    problem:
      'Veel dezelfde vragen en handmatige aanvraagverwerking zorgen voor trage reacties.',
    tags: ['AI-chatbots', 'Procesautomatisering'],
  },
]
