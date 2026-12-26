interface PageSeo {
  title: string;
  description: string;
  keywords: string[];
}

// Search titles and descriptions for each public page. Also used to build the sitemap.
export const pageSeo = {
  '/': {
    title: 'Hydropower, Hydrology & Geology Consultancy in Nepal',
    description:
      'Engineering consultancy in Kathmandu, Nepal for hydropower, hydrology, geology, hydrogeology, water resources, climate change and sustainability.',
    keywords: ['hydrology', 'geology', 'hydrogeology', 'water resources', 'climate change', 'sustainability'],
  },
  '/about': {
    title: 'About Us: Engineering Consultancy in Kathmandu',
    description:
      'Kalpabrikshya Engineering Solutions (KES) is a Nepal-based consultancy for hydropower, water resources, geology and sustainable infrastructure.',
    keywords: ['engineering company Nepal', 'sustainability', 'water resources'],
  },
  '/services': {
    title: 'Hydropower, Hydrology, Geology & GIS Services in Nepal',
    description:
      'Hydropower design, hydrology and flood studies, engineering geology, geotechnical investigation, solar, GIS and CFD services in Nepal.',
    keywords: ['hydrology consultant', 'geology consultant', 'water resource engineering', 'geotechnical investigation', 'GIS'],
  },
  '/projects': {
    title: 'Hydropower Projects in Nepal',
    description:
      'Hydropower projects supported by KES in Nepal, covering feasibility, hydrology, geology, detailed design and construction supervision.',
    keywords: ['hydropower projects Nepal', 'hydrology study', 'geology study'],
  },
  '/research': {
    title: 'Climate Change, Hydrology & Geology Research',
    description:
      'Research on climate change, hydrology, water resources, geology and hydrogeology, with sponsorship and conference support for selected proposals.',
    keywords: ['climate change', 'hydrology research', 'hydrogeology', 'research sponsor', 'conference sponsorship'],
  },
  '/vision': {
    title: 'Global Partners, Conferences & Sustainability',
    description:
      'How KES works with international partners, sponsors conferences and seminars, and promotes sustainable engineering from Nepal to the world.',
    keywords: ['partners', 'conference', 'seminar', 'sponsor', 'sustainability'],
  },
  '/events': {
    title: 'Conferences, Seminars & Workshops',
    description:
      'Engineering conferences, seminars and workshops from KES on hydropower, water resources, climate change and sustainability in Nepal.',
    keywords: ['conference', 'seminar', 'workshop', 'engineering events Nepal'],
  },
  '/blog': {
    title: 'Blog: Hydropower, Water & Sustainability',
    description:
      'Articles from KES engineers on hydropower, hydrology, geology, climate change, renewable energy and sustainable infrastructure.',
    keywords: ['hydropower news', 'renewable energy articles', 'climate change', 'sustainability'],
  },
  '/team': {
    title: 'Our Team: Engineers, Geologists & Hydrogeologists',
    description:
      'Meet the KES team of engineers, geologists, hydrogeologists and field officers working on hydropower and water resource projects in Nepal.',
    keywords: ['hydrogeologist Nepal', 'geologist Nepal', 'civil engineer Nepal'],
  },
  '/credential': {
    title: 'Company Credentials',
    description: 'Company registration, tax registration and quality standards of Kalpabrikshya Engineering Solutions, Kathmandu, Nepal.',
    keywords: ['registered engineering company Nepal'],
  },
  '/careers': {
    title: 'Engineering Careers & Internships in Nepal',
    description: 'Jobs and internships at KES for civil engineers, geologists and hydrologists in Kathmandu, Nepal.',
    keywords: ['engineering jobs Nepal', 'internship Nepal', 'geologist jobs', 'hydrologist jobs'],
  },
  '/contact': {
    title: 'Contact Us: Partner or Consult With KES',
    description:
      'Contact KES in Putalisadak, Kathmandu for hydropower, hydrology and geology consulting, or to become a partner or sponsor.',
    keywords: ['partners', 'sponsor', 'engineering consultant Kathmandu'],
  },
} satisfies Record<string, PageSeo>;

export type SeoPath = keyof typeof pageSeo;
