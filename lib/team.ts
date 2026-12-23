/**
 * Elk profiel heeft dezelfde vaste opbouw, zodat de teamkaarten symmetrisch
 * blijven. Voeg je bij de één iets toe, doe dat dan ook bij de ander.
 */
export type TeamMember = {
  slug: string
  name: string
  initials: string
  role: string
  /** Pad naar een portretfoto in /public; zonder foto tonen we initialen. */
  photo?: string
  email: string
  intro: string
  background: string
  responsibility: string
  vision: string
  /** Vaste volgorde: achtergrond, specialisaties, sterke punten. */
  highlights: [string, string, string]
  traits: [string, string, string]
  quote: string
}

export const team: TeamMember[] = [
  {
    slug: 'andy',
    name: 'Andy Ermers',
    initials: 'AE',
    role: 'Mede-oprichter, techniek & AI',
    email: 'andy@jai-summaops.nl',
    intro:
      'Andy leidt samen met Jim SummaOps en is verantwoordelijk voor de techniek. Hij zorgt dat een goed idee ook echt werkt.',
    background:
      'Andy komt uit Heerlen, woont in Vaals en werkt als AI-specialist. Hij deed IT-ervaring op bij Command Alkon en NLcom en leerde als assistent-manager bij Lidl waar processen op de werkvloer vastlopen.',
    responsibility:
      'Andy bouwt en implementeert de oplossingen, van de eerste technische analyse tot de oplevering. Hij koppelt AI aan de systemen die een bedrijf al gebruikt.',
    vision:
      'Veel MKB’ers zien AI als iets ingewikkelds. Andy wil het juist eenvoudig maken: oplossingen die gewoon werken, weinig onderhoud vragen en je tijd opleveren.',
    highlights: [
      'Bachelor HBO-ICT, Zuyd Hogeschool',
      'Specialisaties: AI, data science, Lean Six Sigma',
      'Sterk in programmeren en AI-implementaties',
    ],
    traits: ['Vrolijk', 'Perfectionistisch', 'Gedreven'],
    quote: 'AI hoeft niet ingewikkeld te zijn.',
  },
  {
    slug: 'jim',
    name: 'Jim Ladeur',
    initials: 'JL',
    role: 'Mede-oprichter, strategie & operatie',
    email: 'jim@jai-summaops.nl',
    intro:
      'Jim leidt samen met Andy SummaOps en is verantwoordelijk voor strategie en operatie. Hij zorgt dat we doen wat we beloven.',
    background:
      'Jim komt uit Kerkrade en woont in Landgraaf. Hij heeft 22 jaar ervaring in industriële automatisering, groeide van ontwikkelaar door tot multidisciplinair manager en overziet complexe systemen snel.',
    responsibility:
      'Jim bewaakt het beleid, de analyse en de kaders van elk project. Hij is het aanspreekpunt van het eerste gesprek tot en met de oplevering en monitoring.',
    vision:
      'Voor veel MKB’ers is AI te complex of te duur. Jim wil het juist praktisch en betaalbaar maken: korte lijnen, geen bureaucratie en oplossingen binnen budget.',
    highlights: [
      '22 jaar ervaring in industriële automatisering',
      'Specialisaties: strategie, beleid, operatie',
      'Sterk in analyse en leiderschap',
    ],
    traits: ['Direct', 'To-the-point', 'Pragmatisch'],
    quote: 'Zeg wat je doet en doe wat je zegt!',
  },
]
