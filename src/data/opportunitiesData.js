// International competition pathways and workshops/seminars.
import { getGuidebookUrl } from "./guidebooks";

export const opportunitiesData = [
  {
    id: "igso",
    name: "IGSO 2027",
    full: "International General Science Olympiad",
    place: "Bangkok, Thailand",
    date: "20–24 March 2027",
    status: "2027 rulebook available",
    description:
      "International science olympiad and project presentation for eligible students. The rulebook lists seven education categories from Class 1 to University.",
    details: [
      "The supplied international project rulebook lists judging on 21 March 2027 at Al Meroz Hotel, Bangkok.",
      "International registration, travel arrangements, fees and qualification are separate from the regional round.",
    ],
    rulebook: getGuidebookUrl("igso"),
    website: "https://generalscienceolympiad.com",
    interest: "",
    image: "/images/olympiad/science-olympiad.jpg",
    imageAlt: "Students participating in a science olympiad examination",
    imagePosition: "center 30%",
    imageCredit: "International General Science Olympiad (IGSO 2027)",
    destinationImage: "",
    destinationAlt: "",
    destinationPosition: "",
    destinationCaption: "",
  },
  {
    id: "innoverse",
    name: "INNOVERSE",
    full: "International Innovation and Research Competition",
    place: "Indonesia (planned)",
    date: "June 2027 (planned)",
    status: "2027 details pending",
    description:
      "A research and innovation competition covering science research, engineering and technology, social innovation, and creative product design.",
    details: [
      "2026 guidebook: high school and university participants; teams up to three students plus one supervisor.",
      "2027 rules, location, fees and selection details will be published when confirmed.",
    ],
    rulebook: getGuidebookUrl("innoverse"),
    website: "",
    interest: "",
    image: "/images/project/08-applied-science.jpg",
    imageAlt: "Student conducting an applied science optics experiment",
    imagePosition: "center 30%",
    imageCredit: "International Innovation and Research Competition (INNOVERSE)",
  },
];

export const programsData = [];

export const opportunitiesPageData = {
  title: "Explore opportunities.",
  subtitle: "Discover workshops, seminars and international competitions.",
  breadcrumb: "Opportunities",
  filters: [
    { id: "all", label: "All Opportunities", href: "/opportunities" },
    {
      id: "workshops",
      label: "Workshops & Seminars",
      href: "/opportunities/workshops",
    },
    {
      id: "global",
      label: "Global Opportunities",
      href: "/opportunities/global",
    },
  ],
  globalHeading: "Global opportunities",
  workshopsHeading: "Workshops & seminars",
  programCtaLabel: "Register Now",
  workshopsEmptyTitle: "Upcoming programmes to be announced",
  workshopsEmptyBody:
    "Approved event dates, details and registration links will appear here.",
  cardCtaLabel: "View Details",
  detail: {
    overviewHeading: "Competition overview",
    detailsHeading: "Event details",
    locationLabel: "Location",
    dateLabel: "Date",
    statusLabel: "Status",
    preparationHeading: "Participation & preparation",
    pathwayHeading: "Selection pathway",
    pathwayBody:
      "Eligible participants may be considered through The Innovation Hunt. International acceptance, registration, funds, and travel arrangements are subject to official requirements. Participation is not automatic.",
    resourcesHeading: "Official resources",
    rulebookLabel: "View Official Rulebook",
    websiteLabel: "Visit Official Website",
    interestActiveLabel: "Express Interest",
    interestPendingLabel: "Interest Form Coming Soon",
  },
};

export function getOpportunityById(id) {
  return opportunitiesData.find((item) => item.id === id) || null;
}
