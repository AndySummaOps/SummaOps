export type TeamMember = {
  slug: string
  name: string
  initials: string
  role: string
  /** Pad naar een portretfoto in /public; zonder foto tonen we initialen. */
  photo?: string
  email?: string
  intro: string
  bio: string[]
  highlights: string[]
  traits: string[]
  quote?: string
}

export const team: TeamMember[] = [
  {
    slug: 'andy',
    name: 'Andy Ermers',
    initials: 'AE',
    role: 'Mede-oprichter & developer',
    email: 'andy@jai-summaops.nl',
    intro:
      'Andy bouwt de oplossingen van SummaOps. Van de eerste analyse tot de oplevering: hij zorgt dat het idee ook echt werkt.',
    bio: [
      'Andy (22) komt uit Vaals en werkt in de regio Parkstad. Hij rondde zijn bachelor HBO-ICT af aan Zuyd Hogeschool in Heerlen, met specialisaties in AI, data science, Lean Six Sigma en online marketing.',
      'Met AI was hij al bezig lang voordat het een hot topic werd, met verschillende eigen projecten. Zijn trotste project: een API waarmee AI-toepassingen eenvoudig kunnen koppelen aan een eigen AI-omgeving.',
      'Via stages bij Command Alkon en NLcom in Maastricht deed hij ervaring op in de IT. Als assistent-manager bij Lidl leerde hij hoe het er op de werkvloer aan toegaat, en waar processen in de praktijk vastlopen.',
    ],
    highlights: [
      'Bachelor HBO-ICT, Zuyd Hogeschool',
      'Specialisaties: AI, data science, Lean Six Sigma',
      'Sterk in programmeren en AI-implementaties',
    ],
    traits: ['Vrolijk', 'Perfectionistisch', 'Gedreven'],
    quote:
      'AI hoeft niet ingewikkeld te zijn. Als het goed gebouwd is, merk je er vooral van dat je tijd overhoudt.',
  },
  {
    slug: 'jim',
    name: 'Jim Ladeur',
    initials: 'JL',
    role: 'Mede-oprichter',
    email: 'jim@jai-summaops.nl',
    intro:
      'Jim bepaalt samen met Andy welke kansen er bij een bedrijf liggen en hoe de oplossing eruit moet zien.',
    bio: ['Binnenkort lees je hier meer over Jim.'],
    highlights: [],
    traits: [],
  },
]
