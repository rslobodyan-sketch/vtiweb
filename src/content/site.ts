export const site = {
  name: "Voice Talent International",
  brand: "VOICE TALENT",
  shortName: "VTI",
  legalName: "Voice Talent International, LLC",
  culture: "Clearly. Correctly. Confidently.",
  tagline: "Professional name readers and commencement specialists.",
  description:
    "Professional name readers and commencement specialists helping universities deliver accurate, polished, and memorable commencement ceremonies.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.voicetalent.llc",
  phone: {
    display: "(909) 929-2500",
    href: "tel:+19099292500",
    compact: "909.929.2500",
  },
  email: "chester@voicetalent.llc",
  founder: {
    name: "Chester Tadeja",
    title: "Founder",
  },
  address: {
    line1: "4200 Chino Hills Parkway",
    line2: "Suite #135-380",
    city: "Chino Hills",
    region: "CA",
    postalCode: "91709",
    country: "United States",
    locality: "Southern California",
  },
  hoursNote:
    "Headquarters are in Southern California. Ceremony support is provided nationwide.",
} as const;

export const navigation = [
  {
    href: "/#services",
    pageHref: "/services",
    label: "Services",
    children: [
      { href: "/services/name-reading", label: "Name Reading" },
      { href: "/services/recording", label: "Recording of Names" },
      { href: "/services/script-writing", label: "Script-Writing" },
      {
        href: "/services/live-announcement-reading",
        label: "Live Announcements",
      },
      {
        href: "/services/commencement-planning",
        label: "Planning & Logistics",
      },
    ],
  },
  { href: "/#how-it-works", pageHref: "/how-it-works", label: "How It Works" },
  { href: "/#work", pageHref: "/work", label: "Work" },
  { href: "/#universities", pageHref: "/universities", label: "Universities" },
  { href: "/#about", pageHref: "/about", label: "About" },
  { href: "/#faq", pageHref: "/faq", label: "FAQ" },
] as const;

export const ctas = {
  primary: {
    href: "/#contact",
    label: "Request a Commencement Consultation",
    shortLabel: "Request a Consultation",
  },
  services: { href: "/#services", label: "Explore Our Services" },
  contact: { href: "/#contact", label: "Contact VTI" },
  process: { href: "/#how-it-works", label: "See How It Works" },
  work: { href: "/#work", label: "Hear VTI in Action" },
} as const;

export const proofPoints = [
  {
    value: "25+",
    label: "Years of experience",
    detail:
      "Live and recorded name-reading services for university commencement ceremonies.",
  },
  {
    value: "99%",
    label: "Names read correctly",
    detail:
      "A stated error rate of 1% or less, compared with a 9% national error rate for names read without trained professional readers.",
  },
  {
    value: "100+",
    label: "Countries represented",
    detail:
      "Extensive experience reading long, challenging, and international names from more than 100 countries.",
  },
] as const;

export const featuredUniversities = [
  "University of Colorado Boulder",
  "UCLA",
  "University of Michigan",
  "Southern New Hampshire University",
  "Walden University",
  "UC Davis",
  "Sam Houston State University",
  "Quinnipiac University",
  "University of Northern British Columbia",
  "Fairleigh Dickinson University",
] as const;

export const clientUniversities = [
  "Antelope Valley College",
  "California State University, Northridge",
  "Cal Poly Pomona",
  "Cal State Dominguez Hills",
  "Cal State LA",
  "Cal State Long Beach",
  "Cal State Monterey Bay",
  "Concordia University, St. Paul",
  "D'Youville College",
  "Fairleigh Dickinson University",
  "Golden Gate University",
  "Loyola Marymount University",
  "Montgomery College",
  "Quinnipiac University",
  "Sam Houston State University",
  "San Bernardino Community College",
  "San Jacinto College",
  "Southern New Hampshire University",
  "The Chicago School",
  "UC Davis",
  "UCI",
  "University of Massachusetts Dartmouth",
  "UCLA",
  "University of Colorado Boulder",
  "University of Michigan",
  "University of Northern British Columbia",
  "University of Phoenix",
  "Walden University",
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Tell us about your ceremony",
    body: "Share the date, venue, estimated graduate count, and how names move across the stage. VTI works directly with commencement teams to understand the ceremony as it is actually run.",
  },
  {
    number: "02",
    title: "We prepare your team",
    body: "Reader placement, sound, and ceremony flow are planned with your coordinators. One, two, or more professional readers are assigned based on the scale and design of the event.",
  },
  {
    number: "03",
    title: "Names, scripts, and logistics are coordinated",
    body: "Name lists, pronunciation, live or recorded announcements, and stage timing are coordinated with your commencement staff, marshals, photography team, and vendors.",
  },
  {
    number: "04",
    title: "Professional readers deliver on ceremony day",
    body: "Readers arrive prepared, work the agreed cue, and deliver names with the pace and presence a university-wide commencement requires.",
  },
  {
    number: "05",
    title: "Graduates hear their names clearly and confidently",
    body: "The moment that matters most is handled with accuracy, composure, and professional consistency — from the first name to the last.",
  },
] as const;

export const videos = [
  {
    id: "gxRWcyXwwiQ",
    title: "Cal Poly — Master's dual-line sample",
    context: "University commencement",
    description:
      "A live name-reading sample from a Cal Poly master's ceremony using a dual-line format.",
  },
  {
    id: "E8kYVafByio",
    title: "Live announcement reading sample",
    context: "Ceremony voice",
    description:
      "A shorter live announcement reading sample from VTI's existing work archive.",
  },
] as const;

export const whyVti = [
  {
    title: "Experience",
    body: "More than 25 years of live and recorded name-reading for university-wide commencements, departmental convocations, and related academic celebrations.",
  },
  {
    title: "Accuracy",
    body: "A stated error rate of 1% or less. Readers specialize in long, challenging, and international names that untrained readers routinely miss.",
  },
  {
    title: "Professional readers",
    body: "A team of more than two dozen readers with diverse backgrounds and voices, assigned to the specific needs and preferences of each institution.",
  },
  {
    title: "University expertise",
    body: "Work with large public university systems, private institutions, specialized colleges, and smaller departmental ceremonies across the United States.",
  },
  {
    title: "Operational coordination",
    body: "Planning for reader placement, sound, stage cues, marshals, photography, and vendors — so name reading sits cleanly inside the ceremony, not beside it.",
  },
  {
    title: "Nationwide capability",
    body: "Based in Southern California and engaged by universities and colleges across the country for both university-wide commencements and smaller convocations.",
  },
] as const;
