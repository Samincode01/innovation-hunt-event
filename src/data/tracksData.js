// Competition tracks/segments — update fees, rules, rubrics, prizes, and registration links here.

export const trackAliases = {
  programming: "hackathon",
};

export const tracksData = [
  {
    status: "Registration Coming Soon",
    registration: "",
    result: "",
    benefits: ["Lunch", "Event T-shirt"],
    id: "showcase",
    title: "Innovation & Project Showcase",
    image: 1,
    fee: "৳350 per participant",
    eligibility: "School, College and University (undergraduate)",
    team: "1–4 members",
    teamMax: 4,
    summary:
      "Show your invention, experiment, model or data-driven solution.",
    description:
      "Present original student work across eight project themes. School, College and Undergraduate University categories are judged separately.",
    pricing: [
      ["1 person", "৳350"],
      ["2 people", "৳700"],
      ["3 people", "৳1,050"],
      ["4 people", "৳1,400"],
    ],
    rules: [
      "Each registration covers one project. Submit the project name and category by the announced deadline.",
      "Projects must be original student work. Cite sources, disclose any AI assistance and use genuine data.",
      "Present the project in 3 minutes, followed by 2 minutes of judges’ questions.",
      "Explain the problem, method, evidence, results or expected impact. Bring an appropriate safe model or demonstration where applicable.",
      "School and college participants should wear their institution uniform.",
      "All members must be ready to answer questions. Report to the designated venue at the scheduled time.",
      "Participants are responsible for project safety; dangerous materials or unsafe demonstrations are prohibited.",
      "The organizing authority’s decision is final.",
    ],
    types: [
      "Experiment: test a scientific question and document findings.",
      "Invention: create a device, prototype or practical solution.",
      "Data Study: investigate and interpret genuine data.",
      "Innovation Model: propose an evidence-based innovative model or solution.",
    ],
    rubric: [
      ["Originality", "25"],
      ["Scientific method / quality of approach", "25"],
      ["Impact", "20"],
      ["Execution / clarity of evidence", "15"],
      ["Communication", "15"],
    ],
    awards:
      "Champion, 1st Runner-up and 2nd Runner-up receive medals and certificates. No cash prize is offered for this segment.",
    international:
      "Eligible selected participants may be considered for international competition pathways (IGSO 2027 in Thailand and planned INNOVERSE 2027 in Indonesia). Selection, eligibility and international arrangements apply; travel is not guaranteed.",
    rulebook: "/assets/Project_Showcase_Guide.pdf",
  },
  {
    status: "Registration Coming Soon",
    registration: "",
    result: "",
    benefits: ["Lunch (finalists)", "Event T-shirt (finalists)"],
    id: "hackathon",
    title: "Hackathon",
    image: 3,
    fee: "Free preliminary · ৳1,200 per finalist team",
    eligibility: "Enrolled students; cross-university teams allowed",
    team: "1–3 members",
    teamMax: 3,
    summary:
      "Pitch online, qualify, then build a working prototype in two hours.",
    description:
      "Free online preliminary round followed by an offline final. The top 20 teams advance and pay the final registration fee only after selection.",
    pricing: [
      ["Online preliminary", "Free"],
      ["Offline final (selected top 20 teams)", "৳1,200 per team"],
    ],
    rules: [
      "Submit an original project abstract (PDF, maximum 2 pages) or a 3–5 minute pitch video via the official form. Include team name, members, university and submitted file or video link.",
      "Copied submissions or fully AI-generated work without original contribution are disqualified. Preliminary scores are averaged; top 20 advance. Tie-break: solution idea, then problem clarity, then referee decision.",
      "Final theme and problem statement revealed at 1:45 PM. Indicative areas: sustainability, campus life, health and digital Bangladesh.",
      "Final build sprint runs 2:00–4:00 PM, 29 January 2027. All final code and prototype work must be completed within that window.",
      "Any language, framework or open-source library is allowed; credit third-party components. Bring laptop, charger and internet access.",
      "Submit a GitHub or Google Drive project link plus a demo video (max 2 minutes) or 5-slide deck by 4:00 PM.",
      "Final judging: 3 minutes to pitch and 2 minutes Q&A. Tie-break: working prototype, then problem and innovation, then referee decision.",
      "Plagiarism or copying another team results in disqualification. Organizers may revise the schedule or rules with notice. Judges’ decisions are final.",
    ],
    timeline: [
      ["1 January 2027", "Preliminary submissions scheduled to open (free)"],
      ["23 January, 11:59 PM", "Online preliminary deadline"],
      ["24–25 January", "Preliminary judging"],
      ["25 January", "Top 20 teams announced by email and WhatsApp"],
      ["26 January, 11:59 PM", "Finalist registration and fee deadline"],
      ["27 January, 8:00 PM", "Online finalist briefing"],
      ["29 January, 1:00–1:45 PM", "Check-in and seat allocation"],
      ["29 January, 1:45 PM", "Rules briefing and theme reveal"],
      ["29 January, 2:00–4:00 PM", "Offline build sprint"],
      ["29 January, 4:00 PM", "Submission deadline"],
      [
        "29 January, 4:15 PM onward",
        "Judging and awards; final timing to be announced",
      ],
    ],
    preliminaryRubric: [
      ["Problem clarity", "25%"],
      ["Solution idea", "30%"],
      ["Feasibility", "25%"],
      ["Presentation clarity", "20%"],
    ],
    rubric: [
      ["Problem identification and innovation", "30%"],
      ["Working prototype and technical implementation", "30%"],
      ["Feasibility and impact", "20%"],
      ["Presentation and demo", "20%"],
    ],
    prizes: [
      ["Champion", "৳8,000"],
      ["1st Runner-up", "৳4,000"],
      ["2nd Runner-up", "৳3,000"],
    ],
    pool: "৳15,000",
    awards:
      "Champion, 1st Runner-up and 2nd Runner-up receive medals and certificates.",
    rulebook: "/assets/Hackathon_Guide.pdf",
  },
  {
    status: "Registration Coming Soon",
    registration: "",
    result: "",
    benefits: ["Lunch", "Event T-shirt"],
    id: "robotics",
    title: "Line Follower Robot (LFR) Challenge",
    image: 4,
    fee: "৳1,500 early bird · ৳2,000 regular / team",
    eligibility: "College and University students",
    team: "1–3 members",
    teamMax: 3,
    summary:
      "Build an autonomous robot and race through a challenging line course.",
    description:
      "Autonomous line-following competition. Teams compete on speed, restarts and distance achieved.",
    pricing: [
      ["Early Bird (deadline to be announced)", "৳1,500 per team"],
      ["Regular", "৳2,000 per team"],
    ],
    rules: [
      "Build an autonomous ground-wheeled robot using onboard sensors and onboard battery power. Any appropriate controller is permitted.",
      "Disable wireless communication during runs. No remote control, external wire feeding or guidance.",
      "Track is flat and high contrast; may include sharp turns, curves, intersections, zigzags, broken and inverse lines. Final track and maximum run duration will be announced.",
      "Start on referee signal. Only one designated team member may enter the arena during a run. No contact or external assistance once started.",
      "A loss of line, unexpected stop or touching the robot triggers a restart. Maximum five restarts; restart from the last passed checkpoint. After the fifth restart the run ends.",
      "Rank by fastest completion time, then fewest restarts, then distance for incomplete runs; referee decision resolves remaining ties.",
      "Secure batteries, insulate wiring, and avoid hazardous materials or track damage. Unsafe robots may be rejected during inspection.",
      "Bring tools, spare parts and charged batteries; report on time. Organizers may adjust track or rules operationally; referee decisions are final.",
    ],
    prizes: [
      ["Champion", "৳5,000"],
      ["1st Runner-up", "৳3,000"],
      ["2nd Runner-up", "৳2,000"],
    ],
    pool: "৳10,000",
    awards:
      "Champion, 1st Runner-up and 2nd Runner-up receive medals and certificates.",
    rulebook: "/assets/LFR_Guide.pdf",
  },
  {
    status: "Registration Coming Soon",
    registration: "",
    result: "",
    benefits: ["Lunch", "Event T-shirt"],
    id: "pitch",
    title: "Research & Innovation Pitch",
    image: 2,
    fee: "৳350 solo · ৳600 duo · ৳900 trio",
    eligibility: "School, College and University (undergraduate)",
    team: "1–3 members",
    teamMax: 3,
    summary:
      "Present a research or innovation idea — even without a completed prototype.",
    description:
      "Pitch one original research or project idea. School, College and Undergraduate University entrants are judged separately. No completed prototype or research paper is required.",
    pricing: [
      ["1 person", "৳350"],
      ["2 people", "৳600"],
      ["3 people", "৳900"],
    ],
    rules: [
      "Submit one English abstract through the designated platform by the announced deadline. Maximum 250 words, Times New Roman, 12 pt.",
      "Abstract must clearly state the research problem/question, proposed approach or solution and significance.",
      "Exactly three slides, submitted at least three days before the event (submission details to be announced).",
      "Present in English within three minutes. State the title and cover introduction, research question/problem, proposed solution and expected impact.",
      "Original ideas are required; plagiarism and academic misconduct are prohibited.",
      "A completed prototype, research paper or collected results are not required; explain assumptions honestly and do not present unverified results as real.",
      "The organizing authority’s decision is final.",
    ],
    types: [
      "Experiment: test a scientific question and document findings.",
      "Invention: create a device, prototype or practical solution.",
      "Data Study: investigate and interpret genuine data.",
      "Innovation Model: propose an evidence-based innovative model or solution.",
    ],
    rubric: [
      ["Originality", "25"],
      ["Scientific method / quality of approach", "25"],
      ["Impact", "20"],
      ["Feasibility and quality of proposed approach", "15"],
      ["Communication", "15"],
    ],
    awards:
      "Champion, 1st Runner-up and 2nd Runner-up receive medals and certificates. No cash prize is offered for this segment.",
    international:
      "Eligible selected participants may be considered for international competition pathways (IGSO 2027 in Thailand and planned INNOVERSE 2027 in Indonesia). Selection, eligibility and international arrangements apply; travel is not guaranteed.",
    rulebook: "/assets/Research_Innovation_Pitch_Guide.pdf",
  },
];

export function getTrackById(id) {
  const resolvedId = trackAliases[id] || id;
  return tracksData.find((track) => track.id === resolvedId) || null;
}
