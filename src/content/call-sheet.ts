export const callSheetSection = {
  kicker: "Behind the ceremony",
  title: "Behind every ceremony is an operation that has to work.",
  body: "Names, timing, travel, readers, locations, and ceremony details all have to arrive in the right hands at the right time. VTI coordinates the details behind the moment so graduates can simply hear their names.",
  coda: ["Every detail has a place.", "Every name has a moment."],
  chain: ["University", "Ceremony", "Reader", "Call sheet", "Ceremony day"],
} as const;

export const callSheetDemo = {
  org: "Voice Talent International",
  packet: "Assignment packet",
  version: "Call sheet V1",
  sampleLabel: "Demonstration packet",
  ceremony: {
    institution: "Crestwood University",
    event: "Fall Commencement Ceremony",
  },
  date: "Saturday, November 21, 2026",
  time: "10:00 AM",
  location: {
    venue: "Lakeshore Arena",
    city: "Chicago, Illinois",
  },
  reader: "Sam Okonkwo",
  compensation: "$2,800.00 USD",
  logistics: [
    { label: "Travel", value: "Arrival / departure details" },
    { label: "Hotel", value: "Accommodation coordinated" },
    { label: "Transfers", value: "Ground transportation" },
  ],
  notes:
    "Reader placement, timing, pronunciation materials and ceremony coordination.",
  statuses: ["Assigned", "Packet issued", "Accepted"] as const,
  currentStatus: "Packet issued",
} as const;

export const operationsGlimpse = {
  kicker: "VTI Operations",
  title: "The same assignment, as the work is run.",
  label: "Demonstration record",
  product: "Assignment",
  institution: "Crestwood University",
  event: "Fall Commencement",
  date: "Nov 21, 2026",
  time: "10:00 AM",
  reader: "Sam Okonkwo",
  role: "Lead Reader",
  compensation: "$2,800.00",
  callSheet: "Call sheet",
  status: "Accepted",
  logistics: ["Travel", "Hotel", "Transfers"],
} as const;
