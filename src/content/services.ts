export type ServiceSlug =
  | "name-reading"
  | "recording"
  | "script-writing"
  | "live-announcement-reading"
  | "commencement-planning";

export type Service = {
  slug: ServiceSlug;
  href: `/services/${ServiceSlug}`;
  title: string;
  navTitle: string;
  eyebrow: string;
  summary: string;
  hero: string;
  problem: string;
  offer: string;
  how: string[];
  benefits: string[];
  image: {
    src: string;
    alt: string;
  };
};

export const services: Service[] = [
  {
    slug: "name-reading",
    href: "/services/name-reading",
    title: "Professional Name Reading",
    navTitle: "Name Reading",
    eyebrow: "Core service",
    summary:
      "Live professional reading of graduate names at university-wide commencement ceremonies, with specialists in long, challenging, and international names.",
    hero: "The names that cross the stage are the ceremony.",
    problem:
      "A commencement ceremony is one of the most important public moments in a student's academic life. Names must be pronounced accurately, delivered with composure, and handled at the pace of a live university event. Untrained reading introduces hesitation, errors, and a tone that does not match the occasion.",
    offer:
      "VTI provides qualified professional name readers for university-wide commencements and smaller departmental convocations. Readers specialize in long and challenging names and have extensive experience with names from more than 100 countries. One, two, or more readers are placed according to the design of the ceremony.",
    how: [
      "VTI works with your commencement team on reader count, placement, and stage cues.",
      "Name lists and pronunciation needs are coordinated before ceremony day.",
      "Readers work with your sound team so names carry clearly in the room.",
      "On the day, readers deliver names live with the pace and presence the ceremony requires.",
    ],
    benefits: [
      "Accuracy under live ceremony pressure",
      "Readers prepared for international and multi-part names",
      "Placement designed around your ceremony, not a generic template",
      "Commercial use of reader voices included in VTI fees",
    ],
    image: {
      src: "/images/ceremony-audience.jpg",
      alt: "Graduates seated in a commencement audience",
    },
  },
  {
    slug: "recording",
    href: "/services/recording",
    title: "Recording of Names",
    navTitle: "Recording of Names",
    eyebrow: "Recorded services",
    summary:
      "Recorded name-reading and pre- or post-ceremony announcements, produced by professional readers for institutions that need finished audio as well as live support.",
    hero: "Finished audio, prepared with the same care as a live reading.",
    problem:
      "Some ceremonies need recorded names or announcements in addition to — or in place of — a live reader. Those recordings still have to sound institutional, accurate, and ready for the room or for later distribution.",
    offer:
      "In addition to live name reading, VTI offers recorded services for pre- and post-ceremony announcements. Fees include commercial use of professional readers' voices for commercial or electronic distribution.",
    how: [
      "You share the names, announcements, and how the audio will be used.",
      "VTI assigns readers whose voices fit the institution and the moment.",
      "Recordings are produced for ceremony playback or later distribution.",
      "Audio can sit alongside live reading when a ceremony needs both.",
    ],
    benefits: [
      "Professional recorded announcements before or after the ceremony",
      "Voices cleared for commercial and electronic use as part of VTI fees",
      "Useful for hybrid, overflow, or distributed viewing",
      "The same pronunciation discipline applied to live reading",
    ],
    image: {
      src: "/images/microphone.jpg",
      alt: "A professional microphone in front of a seated audience",
    },
  },
  {
    slug: "script-writing",
    href: "/services/script-writing",
    title: "Script-Writing Services",
    navTitle: "Script-Writing",
    eyebrow: "Ceremony language",
    summary:
      "Ceremony scripts written to support a polished commencement — so announcements, cues, and spoken moments hold together as one program.",
    hero: "A ceremony sounds finished when the language is finished.",
    problem:
      "Commencement programs move quickly between processional cues, presentations, announcements, and name reading. When the spoken language is assembled late or inconsistently, the room feels it.",
    offer:
      "VTI provides script-writing services as part of its commencement offering, so the spoken program can be prepared with the same professionalism as the name reading itself.",
    how: [
      "Your commencement team shares the order of ceremony and required announcements.",
      "VTI drafts language that fits the institution and the flow of the day.",
      "Scripts are aligned with reader placement and live or recorded announcements.",
      "The finished script supports a cohesive program from opening to recessional.",
    ],
    benefits: [
      "Spoken moments planned, not improvised",
      "Language that matches the formality of commencement",
      "Scripts coordinated with name reading and announcements",
      "Fewer on-stage surprises for coordinators and readers",
    ],
    image: {
      src: "/images/campus-hall.jpg",
      alt: "A formal university interior prepared for a ceremonial gathering",
    },
  },
  {
    slug: "live-announcement-reading",
    href: "/services/live-announcement-reading",
    title: "Live Announcement Reading",
    navTitle: "Live Announcements",
    eyebrow: "Ceremony voice",
    summary:
      "Live professional reading of ceremony announcements — the spoken moments around the name list that keep a commencement clear and composed.",
    hero: "The room needs a steady voice beyond the name list.",
    problem:
      "Commencement is more than a sequence of names. Opening remarks, presentations, transitions, and closing announcements have to land with the same composure. An uncertain voice at the microphone changes the temperature of the entire program.",
    offer:
      "VTI can provide live announcements at ceremonies in addition to graduate name reading. Samples of live announcement reading are available from VTI's work archive, including a Cal Poly master's dual-line sample and additional live reading examples.",
    how: [
      "Announcement needs are identified with your commencement team.",
      "Scripts and cues are prepared before ceremony day.",
      "Readers deliver live announcements as part of the agreed stage plan.",
      "The same professional standard is applied to names and to the language around them.",
    ],
    benefits: [
      "A consistent professional voice across the program",
      "Live announcements coordinated with name reading",
      "Samples available from existing ceremony work",
      "Suitable for university-wide events and smaller celebrations",
    ],
    image: {
      src: "/images/graduates.jpg",
      alt: "Graduates in academic regalia during a commencement ceremony",
    },
  },
  {
    slug: "commencement-planning",
    href: "/services/commencement-planning",
    title: "Commencement Planning & Logistics",
    navTitle: "Planning & Logistics",
    eyebrow: "Ceremony operations",
    summary:
      "Planning for reader placement, sound, stage timing, and coordination with marshals, photography, and vendors — so name reading is built into the ceremony.",
    hero: "Name reading only works when the ceremony around it works.",
    problem:
      "Readers cannot simply arrive and stand at a microphone. Stage entrance and exit, sound, photography, marshals, and volunteer flow all affect whether names are heard cleanly. When those pieces are left uncoordinated, even a capable reader is compromised.",
    offer:
      "VTI offers planning services to design the best use of readers based on needs and placement. The team works with your sound crew on ceremony audio as it relates to name reading, and can work with photography teams, university marshals, commencement volunteers, and vendors so the work is cohesive in both approach and execution.",
    how: [
      "Ceremony design, graduate count, and venue constraints are reviewed with your team.",
      "Reader count and placement are planned for the actual flow of the program.",
      "Stage timing — when readers come on and off — is agreed explicitly.",
      "Sound, photography, marshals, and vendors are coordinated around the name-reading plan.",
    ],
    benefits: [
      "Reader placement designed for your ceremony",
      "Sound planned specifically for name reading",
      "Stage cues agreed with the commencement team",
      "Coordination with photography, marshals, volunteers, and vendors",
    ],
    image: {
      src: "/images/ceremony-stage.jpg",
      alt: "A commencement stage prepared for a formal university ceremony",
    },
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
