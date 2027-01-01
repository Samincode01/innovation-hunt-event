// Centralized contest and opportunity guidebook PDF configuration.
// All files are served statically from public/guidebooks/.

export const guidebooks = {
  showcase: {
    id: "showcase",
    filename: "Project_Showcase_Guide.pdf",
    url: "/guidebooks/Project_Showcase_Guide.pdf",
  },
  hackathon: {
    id: "hackathon",
    filename: "Hackathon_Guide.pdf",
    url: "/guidebooks/Hackathon_Guide.pdf",
  },
  robotics: {
    id: "robotics",
    filename: "LFR_Guide.pdf",
    url: "/guidebooks/LFR_Guide.pdf",
  },
  pitch: {
    id: "pitch",
    filename: "Research_Innovation_Pitch_Guide.pdf",
    url: "/guidebooks/Research_Innovation_Pitch_Guide.pdf",
  },
  "hack-the-norm-2027": {
    id: "hack-the-norm-2027",
    filename: "HACK_THE_NORM_2027_Rulebook.pdf",
    url: "/guidebooks/HACK_THE_NORM_2027_Rulebook.pdf",
  },
  "science-olympiad-2027": {
    id: "science-olympiad-2027",
    filename: "Science_Olympiad_2027_Rulebook.pdf",
    url: "/guidebooks/Science_Olympiad_2027_Rulebook.pdf",
  },
  igso: {
    id: "igso",
    filename: "IGSO_2027_Project_Rulebook_English.pdf",
    url: "/guidebooks/IGSO_2027_Project_Rulebook_English.pdf",
  },
  innoverse: {
    id: "innoverse",
    filename: "INNOVERSE_Guidebook.pdf",
    url: "/guidebooks/INNOVERSE_Guidebook.pdf",
  },
};

export function getGuidebookUrl(id) {
  return guidebooks[id]?.url || "";
}
