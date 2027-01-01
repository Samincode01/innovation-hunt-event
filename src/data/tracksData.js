// Competition tracks/segments — update fees, rules, rubrics, prizes, and registration links here.
import { getGuidebookUrl } from "./guidebooks";

export const trackAliases = {
  programming: "hackathon",
};

export const tracksData = [
  {
    status: "Registration Coming Soon",
    registration: "",
    date: "TBA",
    result: "",
    benefits: ["Lunch", "Certificate of Participation"],
    id: "showcase",
    title: "Innovation & Project Showcase",
    image: 1,
    fee: "৳300 – ৳1,200 (1–4 members)",
    eligibility: "School, College and University (Undergraduate)",
    team: "1–4 members",
    teamMax: 4,
    summary:
      "Demonstrate your scientific experiment, invention, prototype, data-driven research or practical solution.",
    description:
      "Innovation & Project Showcase is a project presentation competition where students demonstrate original scientific experiments, developed inventions, technological prototypes, data-driven research and practical solutions to real-world problems across eight project themes. The competition focuses on project development, practical implementation, scientific investigation and the demonstration of actual work. School, College and Undergraduate University participants will be evaluated separately within their respective education categories.",
    pricing: [
      ["1 person", "৳300"],
      ["2 people", "৳600"],
      ["3 people", "৳900"],
      ["4 people", "৳1,200"],
    ],
    rules: [
      "Each registration covers one project. Participants must submit their project name and category by the announced deadline.",
      "Projects must represent original student work. Participants must cite relevant sources, disclose any AI assistance and use genuine data.",
      "Each individual or team will have three minutes to present their project, followed by two minutes of questions from the judges.",
      "Participants must explain the problem, methodology, evidence, results or expected impact. An appropriate and safe model or demonstration must be presented where applicable.",
      "School and college participants should wear their respective institution's uniform.",
      "All team members must be prepared to answer questions from the judges and report to the designated venue at the scheduled time.",
      "Participants are responsible for ensuring the safety of their projects. Dangerous materials and unsafe demonstrations are strictly prohibited.",
      "The organizing authority’s decision shall be final.",
    ],
    types: [
      "Experimental Research Project: Present a conducted scientific experiment supported by documented observations and findings.",
      "Technology & Invention Project: Showcase a developed device, working prototype, software application or technological invention.",
      "Data-driven Research Project: Present research supported by genuine collected data, analysis and findings.",
      "Applied Innovation Project: Demonstrate a developed model, prototype or practical solution to a real-world problem.",
    ],
    rubric: [
      ["Originality", "25"],
      ["Scientific Method / Quality of Approach", "25"],
      ["Impact", "20"],
      ["Execution / Clarity of Evidence", "15"],
      ["Communication", "15"],
      ["Total", "100"],
    ],
    awards:
      "Champion, 1st Runner-up and 2nd Runner-up receive medals and certificates in recognition of their achievements. No cash prize is offered for this segment.",
    international:
      "Eligible selected participants may have the opportunity to participate in IGSO 2027 in Thailand and the planned INNOVERSE 2027 in Indonesia, subject to the respective competitions’ eligibility and selection criteria. International registration, airfare, visa, accommodation and other travel-related expenses shall be borne by the participants.",
    rulebook: getGuidebookUrl("showcase"),
  },
  {
    status: "Registration Open",
    registration:
      "https://www.festogy.com/events/the-innovation-hunt-season-1-2027-noakhali-regional-round/activities/hackathon-online-preliminary-round-06e010c9",
    date: "29 January 2027",
    result: "",
    benefits: [
      "Digital Certificate of Participation (Online Preliminary Round)",
      "Lunch (Offline Final Round)",
      "Official Event T-shirt (Offline Final Round)",
      "Printed Certificate of Participation (Offline Final Round)",
    ],
    id: "hackathon",
    title: "Hackathon",
    image: 3,
    fee: "Free preliminary · Final fee To Be Confirmed",
    eligibility:
      "College and University (Undergraduate) students; cross-institution teams allowed",
    team: "1–3 members",
    teamMax: 3,
    summary:
      "Pitch online in the free preliminary round, qualify, then build a working prototype in two hours.",
    description:
      "Hackathon is a competitive technology development challenge where students collaborate to design and develop innovative digital solutions to real-world problems within a limited timeframe. The competition consists of a free online preliminary round followed by an offline final round. The top 30 teams are expected to qualify for the offline final, subject to revision by the organizing authority. Only selected finalist teams will be required to complete the final registration process and pay the applicable registration fee.",
    indicativeThemes: [
      "Sustainability",
      "Campus Life",
      "Health",
      "Digital Bangladesh",
    ],
    pricing: [
      ["Online Preliminary Round", "Free"],
      ["Offline Final Round (Selected Finalist Teams)", "To Be Confirmed"],
    ],
    pricingNote:
      "Only selected finalist teams will be required to pay the final registration fee.",
    rules: [
      "Participants must submit their original project abstract (PDF, maximum 2 pages) or a 3 to 5 minute pitch video through the official submission form before the announced deadline, including team name, team members' details, institution names and the submitted document or video link.",
      "Copied submissions or fully AI-generated work without original contribution will result in disqualification.",
      "Preliminary judging scores will be averaged. In the event of a tie, priority will be given to the solution idea, followed by problem clarity and the referee's decision.",
      "The final theme and problem statement are scheduled to be revealed at 1:45 PM on the competition day.",
      "The offline development sprint is scheduled to run from 2:00 PM to 4:00 PM. All final code and prototype development must be completed within the designated development period.",
      "Participants may use any programming language, framework or open-source library. All third-party components must be appropriately credited.",
      "Participants must bring their own laptops, chargers and necessary internet access.",
      "Each team must submit a GitHub or Google Drive project link, along with either a demonstration video not exceeding two minutes or a five-slide presentation, by the designated submission deadline.",
      "Each team will have three minutes to present its solution, followed by two minutes of questions from the judges.",
      "In the event of a tie during final judging, priority will be given to the working prototype, followed by problem identification and innovation, and the referee's decision.",
      "Plagiarism or copying another team's work will result in disqualification.",
      "The organizing authority reserves the right to revise the schedule or competition rules with notice. The judges' decisions shall be final.",
    ],
    timeline: [
      ["27 December 2026", "Online preliminary submissions scheduled to open"],
      ["15 January 2027, 11:59 PM", "Online preliminary submission deadline"],
      ["16 January 2027", "Preliminary judging"],
      ["18 January 2027", "Selected finalists announced via email"],
      ["22 January 2027, 11:59 PM", "Finalist registration and fee payment deadline"],
      ["27 January 2027, 8:00 PM", "Online finalist briefing"],
      ["29 January 2027, 1:00–1:45 PM", "Check-in and seat allocation"],
      ["29 January 2027, 1:45 PM", "Rules briefing and theme reveal"],
      ["29 January 2027, 2:00–4:00 PM", "Offline development sprint"],
      ["29 January 2027, 4:00 PM", "Final project submission deadline"],
      ["29 January 2027, 4:15 PM onward", "Final judging and awards"],
    ],
    timelineNote:
      "All published times are in Bangladesh Standard Time (BST). Final judging and award ceremony timings will be confirmed by the organizing authority. The offline event schedule may be adjusted on the competition day depending on prevailing circumstances.",
    preliminaryRubric: [
      ["Problem Clarity", "25%"],
      ["Solution Idea", "30%"],
      ["Feasibility", "25%"],
      ["Presentation Clarity", "20%"],
      ["Total", "100%"],
    ],
    rubric: [
      ["Problem Identification and Innovation", "30%"],
      ["Working Prototype and Technical Implementation", "30%"],
      ["Feasibility and Impact", "20%"],
      ["Presentation and Demo", "20%"],
      ["Total", "100%"],
    ],
    prizes: [
      ["Champion", "৳8,000"],
      ["1st Runner-up", "৳4,000"],
      ["2nd Runner-up", "৳3,000"],
    ],
    pool: "৳15,000",
    awards:
      "Cash prizes, medals and award certificates will be awarded exclusively to the top three winning teams. Cash prize amounts are awarded per winning team.",
    rulebook: getGuidebookUrl("hackathon"),
  },
  {
    status: "Registration Coming Soon",
    registration: "",
    date: "TBA",
    result: "",
    benefits: ["Lunch", "Official Event T-shirt", "Certificate of Participation"],
    id: "robotics",
    title: "Line Follower Robot (LFR) Challenge",
    image: 4,
    fee: "৳500 solo · ৳1,000 duo · ৳1,500 trio",
    eligibility: "College and University students",
    team: "1–3 members (Solo, Duo, Trio)",
    teamMax: 3,
    summary:
      "Design, build and programme an autonomous robot to navigate a challenging line-following track.",
    description:
      "The Line Follower Robot (LFR) Challenge is an autonomous robotics competition where participants design, build and programme robots to navigate a designated line-following track. The competition evaluates navigation accuracy, speed, checkpoint completion, technical performance and the robot's ability to operate autonomously within a specified time limit. Participants must develop robots capable of completing the track without remote control or external assistance.",
    robotSpecs: [
      ["Length (maximum)", "25 cm"],
      ["Width (maximum)", "25 cm"],
      ["Height (maximum)", "25 cm"],
      ["Weight including batteries (maximum)", "2 kg"],
    ],
    competitionFormat: [
      ["Robot Calibration", "3 minutes"],
      ["Maximum Competition Run", "5 minutes"],
    ],
    competitionFormatNote:
      "Each team will receive three minutes to calibrate its robot before the official competition run. Each competition run must be completed within a maximum of five minutes, excluding the calibration period. The competition timer will continue running during restarts.",
    scoring: [
      ["Each Successfully Completed Checkpoint", "+10"],
      ["Each Restart", "−5"],
      ["Repeated Completion of a Checkpoint", "0"],
      ["Skipping a Checkpoint", "Not permitted"],
    ],
    scoringNote:
      "Final Score = Total Checkpoint Points − Total Restart Penalties",
    rankingCriteria: [
      "Highest final score.",
      "Shortest track completion time.",
      "Fewest restarts.",
      "Greatest distance covered in the case of incomplete runs.",
      "Referee's final decision in the event of an unresolved tie.",
    ],
    pricing: [
      ["Solo (1 participant)", "৳500"],
      ["Duo (2 participants)", "৳1,000"],
      ["Trio (3 participants)", "৳1,500"],
    ],
    pricingNote:
      "Registration fees are calculated at ৳500 per participant, with the total fee determined by team size.",
    rules: [
      "Participants must design and build autonomous line-following robots that comply with the specified size (max 25 × 25 × 25 cm), weight (max 2 kg including batteries) and safety requirements. One competing robot per registered team.",
      "Robots must be fully autonomous, ground-based and wheeled, operating using onboard sensors and onboard battery power. Any suitable controller, sensor, motor or programming platform is permitted. Remote control, external power supply and wired or wireless control during competition runs are strictly prohibited.",
      "Each team will receive three minutes for robot calibration before the official run, and each competition run will have a maximum duration of five minutes.",
      "The robot must start from the designated starting position upon receiving the referee's signal. Only one designated team member may enter the competition arena during the run.",
      "The track is a flat, high-contrast line-following surface that may include sharp turns, curved paths, intersections, zigzag sections, broken lines, inverse lines and designated checkpoints.",
      "Robots must follow the designated track and successfully cross all checkpoints in the correct sequence. Skipping any checkpoint is strictly prohibited. Each successfully completed checkpoint earns 10 points; previously completed checkpoints do not earn additional points when crossed again.",
      "If a robot loses the line, stops unexpectedly or requires physical intervention, a restart will be recorded. Following a restart, the robot must resume from the last successfully completed checkpoint under the referee's supervision (or from the starting position if no checkpoint has been completed).",
      "Each restart results in a deduction of five points. A maximum of five restarts is permitted during a competition run; the run ends upon reaching the restart limit or the five-minute time limit.",
      "Participants must not touch, guide or interfere with the robot during an official run unless authorized by the referee for a restart. Hardware or software modifications are prohibited during an official competition run.",
      "Participants must bring their own robots, tools, spare components, charged batteries and necessary equipment. All robots are subject to technical and safety inspection before competing; damaged batteries, unsafe wiring, hazardous materials or robots capable of damaging the track or endangering others may result in rejection or disqualification.",
      "Participants must report to the competition venue at the designated time and follow all instructions provided by the referees and organizing team. The organizing authority reserves the right to revise the competition format, track layout, schedule or rules where necessary. The referee's decision shall be final.",
    ],
    prizes: [
      ["Champion", "৳5,000"],
      ["1st Runner-up", "৳3,000"],
      ["2nd Runner-up", "৳2,000"],
    ],
    pool: "৳10,000",
    awards:
      "Cash prizes, medals and award certificates will be awarded exclusively to the top three winning teams. Cash prize amounts are awarded per winning team.",
    rulebook: getGuidebookUrl("robotics"),
  },
  {
    status: "Registration Coming Soon",
    registration: "",
    date: "TBA",
    result: "",
    benefits: ["Lunch", "Official event T-shirt", "Certificate of Participation"],
    id: "pitch",
    title: "Research & Innovation Pitch",
    image: 2,
    fee: "৳350 solo · ৳700 duo · ৳1,050 trio",
    eligibility: "School, College and University (undergraduate)",
    team: "1–3 members",
    teamMax: 3,
    summary:
      "Present an original research or innovation idea in three minutes — no prototype or completed paper required.",
    description:
      "Research & Innovation Pitch is a three-minute idea presentation competition where students present original research ideas, technological concepts, innovative projects or creative solutions to real-world problems. A physical model, working prototype, completed research paper or experimental results are not required.",
    pricing: [
      ["Solo (1 participant)", "৳350"],
      ["Duo (2 participants)", "৳700"],
      ["Trio (3 participants)", "৳1,050"],
    ],
    rules: [
      "Participants must prepare an abstract in English, not exceeding 250 words, using Times New Roman, 12 pt.",
      "The abstract must clearly describe the research problem or question, proposed solution or approach, and expected significance.",
      "A printed copy of the abstract must be brought on the competition day and submitted to the judges before the presentation session begins.",
      "Participants must prepare exactly three presentation slides in PPTX or PDF format.",
      "The digital presentation file must be submitted to the designated organizing team on the competition day via USB flash drive, email, WhatsApp or another designated submission channel before the presentation session begins.",
      "Each individual or team must present their idea in English within a strict three-minute time limit.",
      "The presentation should cover the introduction, research question or problem statement, proposed solution and expected impact.",
      "A physical model, completed prototype, research paper or previously collected data is not mandatory.",
      "Original ideas are required. Plagiarism, fabricated results and academic misconduct are strictly prohibited.",
      "The organizing authority’s decision shall be final and binding.",
    ],
    types: [
      "Experimental Research Idea: Propose a scientific question, hypothesis or experimental approach.",
      "Technology & Innovation Idea: Present an original concept for technological innovation or a potential project.",
      "Data-driven Research Idea: Propose a study involving data collection, analysis or interpretation.",
      "Innovative Problem-solving Idea: Present a creative and practical solution to a real-world problem.",
    ],
    rubric: [
      ["Originality", "25"],
      ["Scientific method / quality of approach", "25"],
      ["Impact", "20"],
      ["Feasibility and quality of proposed approach", "15"],
      ["Communication", "15"],
    ],
    awards:
      "All registered participants receive a Certificate of Participation. Winners will additionally receive medals in recognition of their achievements. No cash prize is offered for this segment.",
    international:
      "Eligible selected participants may have the opportunity to participate in IGSO 2027 in Thailand and the planned INNOVERSE 2027 in Indonesia, subject to the respective competitions’ eligibility and selection criteria. International registration, airfare, visa, accommodation and other travel-related expenses shall be borne by the participants.",
    rulebook: getGuidebookUrl("pitch"),
  },
  {
    status: "Registration Open",
    registration:
      "https://www.festogy.com/events/the-innovation-hunt-season-1-2027-noakhali-regional-round/activities/hackathon-online-preliminary-round-06e010c9",
    date: "29 January 2027",
    venue: "Mode: Fully Online (Google Meet)",
    result: "",
    benefits: [],
    id: "hack-the-norm-2027",
    eyebrow: "THE INNOVATION HUNT PRESENTS",
    title: "HACK THE NORM 2027",
    tagline: "Break the Norm. Build the Future.",
    image: 3,
    fee: "Free preliminary · Final fee To Be Announced",
    eligibility:
      "College and University (Undergraduate) students; cross-institution teams allowed",
    team: "1–3 members · Fully Online",
    teamMax: 3,
    facts: [
      {
        label: "ELIGIBILITY",
        value:
          "College and University (Undergraduate) students; cross-institution teams allowed",
      },
      { label: "TEAM SIZE", value: "1–3 members" },
      { label: "COMPETITION MODE", value: "Fully Online" },
    ],
    summary:
      "Pitch your idea in the free preliminary round, qualify for the online final, and present your working prototype to a panel of judges.",
    description:
      "HACK THE NORM 2027 is a fully online hackathon presented by The Innovation Hunt, where students collaborate to design and develop innovative digital solutions to real-world problems. The competition consists of a free online preliminary round followed by an online final round. The top 30 teams are expected to qualify for the final round, subject to revision by the organizing authority. Only selected finalist teams pay the applicable final registration fee.",
    indicativeThemes: [
      "Sustainability",
      "Campus Life",
      "Health",
      "Digital Bangladesh",
    ],
    indicativeThemesNote:
      "Detailed final-round instructions, including any applicable theme or problem statement, will be communicated to selected finalist teams before the final submission deadline.",
    formatCards: [
      {
        title: "Round 1 · Online Preliminary",
        description:
          "Submit an original project abstract (max. two pages) or a 3–5 minute pitch video.",
        meta: "Deadline: 15 January 2027",
      },
      {
        title: "Round 2 · Online Final",
        description:
          "Submit a working prototype and supporting materials, then present live via Google Meet.",
        meta: "Submission: 27 January 2027",
      },
    ],
    pricing: [
      ["Online Preliminary Round", "Free"],
      ["Online Final Round (selected finalists)", "To Be Announced"],
    ],
    pricingNote:
      "Only selected finalist teams will be required to pay the final registration fee.",
    benefitCards: [
      {
        title: "Online preliminary round",
        description: "Digital Certificate of Participation",
      },
      {
        title: "Online final round",
        description:
          "Digital Certificate of Participation; opportunity to compete for cash prizes",
      },
    ],
    rules: [
      "Participants must submit an original project abstract (PDF, maximum two pages) or a 3–5 minute pitch video through the official form before the preliminary deadline, including team and institution details.",
      "Copied submissions or fully AI-generated work without original contribution will result in disqualification.",
      "Preliminary judging scores will be averaged. Ties will be resolved by solution idea, followed by problem clarity and the referee's decision.",
      "Selected finalists must complete registration and fee payment by 22 January 2027.",
      "Final project files, prototypes and supporting materials must be submitted by 27 January 2027.",
      "Any programming language, framework or open-source library may be used; credit all third-party components.",
      "Participants must ensure access to a suitable computer, stable internet connection and necessary equipment.",
      "Each team must submit a GitHub or Google Drive project link, plus a demo video (maximum two minutes) or a five-slide presentation.",
      "Finalist teams must attend their assigned Google Meet presentation session.",
      "Each team has three minutes to present, followed by two minutes of questions from judges.",
      "Final ties: working prototype, followed by problem identification and innovation, and the referee's decision.",
      "Plagiarism or copying another team's work will result in disqualification.",
      "The organizing authority may revise the schedule or rules with notice. The judges' decisions are final.",
    ],
    timeline: [
      ["27 Dec 2026", "Online preliminary submissions open"],
      ["15 Jan 2027, 11:59 PM", "Online preliminary submission deadline"],
      ["16–17 Jan 2027", "Preliminary judging and evaluation"],
      ["18 Jan 2027", "Selected finalists announced via email"],
      ["22 Jan 2027, 11:59 PM", "Finalist registration and fee payment deadline"],
      ["27 Jan 2027, 11:59 PM", "Final project submission deadline"],
      ["28 Jan 2027", "Final presentation schedule publication"],
      ["29 Jan 2027, 5:30 PM", "Google Meet link activation"],
      ["29 Jan 2027, 6:00–11:00 PM", "Online final presentations and judging"],
      ["30 Jan 2027", "Official result publication"],
    ],
    timelineNote:
      "All times are in Bangladesh Standard Time (UTC+6). Individual presentation schedules and joining instructions will be shared with selected teams.",
    preliminaryRubric: [
      ["Problem Clarity", "25%"],
      ["Solution Idea", "30%"],
      ["Feasibility", "25%"],
      ["Presentation Clarity", "20%"],
      ["Total", "100%"],
    ],
    rubric: [
      ["Problem Identification and Innovation", "30%"],
      ["Working Prototype and Technical Implementation", "30%"],
      ["Feasibility and Impact", "20%"],
      ["Presentation and Demo", "20%"],
      ["Total", "100%"],
    ],
    prizes: [
      ["Champion", "To Be Announced"],
      ["1st Runner-up", "To Be Announced"],
      ["2nd Runner-up", "To Be Announced"],
    ],
    pool: "To Be Announced",
    awards:
      "Cash prizes will be awarded to the top three winning teams. The total cash prize pool and individual prize amounts will be announced later. Cash prizes are awarded per winning team.",
    eventDetails: [
      ["Event", "HACK THE NORM 2027 — The Innovation Hunt"],
      ["Mode", "Fully Online"],
      ["Final judging platform", "Google Meet"],
      ["Final judging", "29 January 2027, 6:00–11:00 PM (BST)"],
      ["Result publication", "30 January 2027"],
    ],
    sidePanel: {
      heading: "Free Preliminary Round",
      subheading: "Final round fee: To Be Announced",
      facts: [
        ["Preliminary deadline", "15 Jan 2027"],
        ["Final judging", "29 Jan 2027"],
        ["Mode", "Fully Online"],
        ["Prize pool", "To Be Announced"],
      ],
      resourcesTitle: "FINALIST RESOURCES",
      resources: [
        { label: "Selected Finalist Teams", note: "Available 18 January 2027" },
        {
          label: "Final Presentation Schedule (PDF)",
          note: "Available 28 January 2027",
        },
        { label: "Join Google Meet", note: "Opens 29 January, 5:30 PM (BST)" },
      ],
      extraHeading: "FINAL JUDGING",
      extraLines: [
        "29 January 2027",
        "6:00 PM–11:00 PM (BST)",
        "Result publication: 30 January",
      ],
      extraNote:
        "Selected finalist teams will receive their presentation slots and the Google Meet link via email.",
      disclaimer: "No payment is collected on this website.",
    },
    rulebook: getGuidebookUrl("hack-the-norm-2027"),
  },
  {
    status: "Registration Coming Soon",
    registration: "",
    date: "To Be Announced",
    venue: "Mode: Fully Online (Nationwide · Bangladesh)",
    result: "",
    benefits: [],
    id: "science-olympiad-2027",
    eyebrow: "The Innovation Hunt Presents",
    title: "Science Olympiad 2027",
    tagline: "Think Deeper. Discover More.",
    image: 6,
    fee: "To Be Announced",
    eligibility:
      "Classes 6–12 or equivalent, according to subject eligibility",
    team: "Fully Online",
    teamMax: 1,
    facts: [
      {
        label: "ELIGIBILITY",
        value: "Classes 6–12 or equivalent, according to subject eligibility",
      },
      {
        label: "SUBJECTS",
        value: "Mathematics, Physics, Chemistry & Biology",
      },
      { label: "COMPETITION MODE", value: "Fully Online" },
    ],
    subjectHero: {
      eyebrow: "Nationwide · Fully Online",
      titlePrefix: "Explore science.",
      titleHighlight: "Challenge your mind.",
      description:
        "Four subjects. Three educational levels. One platform for tomorrow's innovators.",
      subjects: [
        { mark: "∑ π", name: "Mathematics" },
        { mark: "F = ma", name: "Physics" },
        { mark: "H₂O", name: "Chemistry" },
        { mark: "DNA", name: "Biology" },
      ],
    },
    summary:
      "Challenge your scientific understanding, sharpen your problem-solving skills, and compete with students across Bangladesh in a fully online Olympiad.",
    description:
      "Science Olympiad 2027 is a nationwide online academic competition presented by The Innovation Hunt, designed to encourage scientific curiosity, logical reasoning and problem-solving among school and college students. Participants will compete in subject- and educational-level-specific online assessments in Mathematics, Physics, Chemistry and Biology. Questions and assessment requirements will be appropriate to the participating educational level. The competition will be conducted entirely online, and participants from across Bangladesh are welcome to join. The official registration process, examination schedule, detailed assessment format and rules will be announced before the competition opens.",
    categoryCards: [
      { title: "Junior", subtitle: "Classes 6–8", note: "Mathematics" },
      {
        title: "Secondary",
        subtitle: "Classes 9–10",
        note: "All four subjects",
      },
      {
        title: "Higher Secondary",
        subtitle: "Classes 11–12 or equivalent",
        note: "All four subjects",
      },
    ],
    subjectMatrix: {
      headers: [
        "Subject",
        "Junior (6–8)",
        "Secondary (9–10)",
        "Higher Secondary (11–12)",
      ],
      rows: [
        ["Mathematics", "Eligible", "Eligible", "Eligible"],
        ["Physics", "—", "Eligible", "Eligible"],
        ["Chemistry", "—", "Eligible", "Eligible"],
        ["Biology", "—", "Eligible", "Eligible"],
      ],
    },
    olympiadCategoriesNote:
      "University students are not eligible for the currently planned Olympiad categories. The final eligibility and registration requirements will be confirmed in the official rulebook.",
    formatCards: [
      {
        title: "Online subject-based assessment",
        description:
          "Participants will complete an online examination for their selected eligible subject and educational level. The official exam platform and joining instructions will be announced.",
      },
      {
        title: "Evaluation & results",
        description:
          "Results will be evaluated according to the approved subject- and level-specific assessment criteria. Winners will be announced after the results are verified.",
      },
    ],
    assessmentDetails: [
      ["Competition mode", "Fully Online"],
      ["Exam platform", "To Be Announced"],
      ["Question format", "To Be Announced"],
      ["Exam duration", "To Be Announced"],
      ["Total marks & scoring", "To Be Announced"],
      ["Exam language", "To Be Announced"],
      ["Subject registration limits", "To Be Announced"],
    ],
    pricing: [["Science Olympiad 2027", "To Be Announced"]],
    pricingNote:
      "Registration fees and payment instructions will be published through the official registration channels once confirmed.",
    rulesIntro:
      "Detailed competition rules will be published in the official Olympiad rulebook before registration opens.",
    rules: [
      "Participants must meet the eligibility requirements for their selected subject and educational level.",
      "Participants must provide accurate registration and educational information.",
      "Participants must follow the official examination instructions, approved timings and technical requirements.",
      "Unauthorized assistance, impersonation, plagiarism or violation of examination rules may result in disqualification.",
      "Permitted materials, calculator use, online examination procedures, scoring and tie-breaking rules will be specified in the official rulebook.",
    ],
    timeline: [
      ["Official competition launch", "To Be Announced"],
      ["Registration opens", "To Be Announced"],
      ["Registration deadline", "To Be Announced"],
      ["Examination schedule publication", "To Be Announced"],
      ["Online Olympiad examination", "To Be Announced"],
      ["Official result publication", "To Be Announced"],
    ],
    timelineNote:
      "Published examination times will be in Bangladesh Standard Time (BST, UTC+6).",
    prizes: [
      ["Champion", "To Be Announced"],
      ["1st Runner-up", "To Be Announced"],
      ["2nd Runner-up", "To Be Announced"],
    ],
    pool: "To Be Announced",
    prizeNote:
      "The current award plan recognizes the top three participants in each eligible subject and educational-level group. Award details and any cash prize amounts will be announced separately.",
    awards:
      "The planned awards include Champion, 1st Runner-up and 2nd Runner-up in every eligible subject-level group. The award format, certificate availability and any additional recognition will be announced with the official competition details.",
    eventDetails: [
      ["Event", "Science Olympiad 2027"],
      ["Presented by", "The Innovation Hunt"],
      ["Competition mode", "Fully Online"],
      ["Coverage", "Nationwide · Bangladesh"],
      ["Exam platform", "To Be Announced"],
      ["Competition date", "To Be Announced"],
      ["Registration status", "Coming Soon"],
    ],
    sidePanel: {
      heading: "Coming Soon",
      subheading:
        "Registration is not open yet. Official details will be published before the competition launches.",
      facts: [
        ["Registration opens", "To Be Announced"],
        ["Registration fee", "To Be Announced"],
        ["Competition date", "To Be Announced"],
        ["Mode", "Fully Online"],
        ["Prize pool", "To Be Announced"],
      ],
      disabledLabel: "Register on Festogy · Coming Soon",
      resourcesTitle: "COMPETITION RESOURCES",
      resources: [
        { label: "Examination Schedule (PDF)" },
        { label: "Join Online Examination" },
        { label: "View Results" },
      ],
      extraNote:
        "The examination link and instructions will be released through official channels. All resources will be activated when confirmed.",
      disclaimer: "No payment is collected on this website.",
    },
    rulebook: getGuidebookUrl("science-olympiad-2027"),
  },
];

export function getTrackById(id) {
  const resolvedId = trackAliases[id] || id;
  return tracksData.find((track) => track.id === resolvedId) || null;
}
