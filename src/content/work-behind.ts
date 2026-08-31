export const workBehind = {
  eyebrow: "The work behind every name",
  title: "From first brief to the last name on the list.",
  lede: "VTI does not simply send a reader to a microphone. The ceremony is coordinated — names, placement, timing, and the packet the day is run from.",
} as const;

export const workStages = [
  {
    id: "brief",
    number: "01",
    kicker: "Ceremony brief",
    title: "The ceremony, as it is actually run.",
    body: "A commencement team shares the date, venue, expected graduate count, and how names will reach the lectern. Preparation starts from that brief — not a generic booking.",
    facts: [
      { label: "Date", value: "Ceremony weekend" },
      { label: "Venue", value: "University hall" },
      { label: "Graduates", value: "Name count provided" },
      { label: "Names", value: "List and pronunciation notes" },
    ],
  },
  {
    id: "team",
    number: "02",
    kicker: "Team",
    title: "The right reader, placed with intent.",
    body: "One, two, or more professional readers are prepared for the scale and design of the day. The assignment is specific: role, lectern, and cue.",
    facts: [
      { label: "Role", value: "Lead name reader" },
      { label: "Placement", value: "Lectern, as designed" },
      { label: "Support", value: "Second reader when required" },
      { label: "Status", value: "Assigned" },
    ],
  },
  {
    id: "call-sheet",
    number: "03",
    kicker: "Call sheet",
    title: "One packet. One shared plan.",
    body: "The assignment is issued as a call sheet — reader, venue, timing, and role — so the commencement team and the reader are working from the same document.",
    facts: [],
  },
  {
    id: "ceremony",
    number: "04",
    kicker: "Ceremony day",
    title: "The room, the cue, the names.",
    body: "Readers arrive to the agreed call, work the cue with marshals and sound, and deliver names with the pace a university-wide commencement requires.",
    facts: [
      { label: "Call", value: "Agreed with the commencement team" },
      { label: "Cue", value: "On and off stage, explicitly timed" },
      { label: "Delivery", value: "Live name reading" },
    ],
  },
  {
    id: "completion",
    number: "05",
    kicker: "Completion",
    title: "The assignment closes cleanly.",
    body: "When the last name is read, the work of the day is recorded. The assignment moves from issued to delivered to complete — including compensation as agreed.",
    facts: [
      { label: "Issued", value: "Call sheet in hand" },
      { label: "Delivered", value: "Ceremony complete" },
      { label: "Closed", value: "Assignment and compensation recorded" },
    ],
  },
] as const;

export const sampleCallSheet = {
  label: "Sample assignment packet",
  event: "Spring Commencement",
  institution: "A university ceremony",
  reader: "Assigned lead reader",
  venue: "University commencement hall",
  date: "Saturday of ceremony weekend",
  time: "3:00 p.m.",
  callTime: "1:30 p.m.",
  assignment: "Live name reading",
  compensation: "Per ceremony agreement",
  status: "Issued",
} as const;
