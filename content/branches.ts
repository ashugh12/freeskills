/** Tech and engineering, by branch. We do not write lessons here. We put trusted sources in a useful order. */
export type StepKind = "watch" | "learn" | "deep" | "practise" | "prove";
export type BranchStep = { kind: StepKind; title: string; by: string; url: string; line: string; note?: string };
export type Branch = {
  slug: string;
  name: string;
  /** Short name for buttons. */
  short: string;
  group: "Computing" | "Engineering";
  line: string;
  steps: BranchStep[];
  /** Branches that combine well with this one. */
  mix: [slug: string, why: string][];
  /** Our own pages that go further. */
  ours?: [href: string, title: string][];
};

export const stepNames: Record<StepKind, string> = { watch: "Watch", learn: "Learn", deep: "Go deeper", practise: "Practise", prove: "Prove it" };

type S = [title: string, by: string, url: string, line: string, note?: string];
const steps = (watch: S, learn: S, deep: S, practise: S, prove: S): BranchStep[] =>
  ([["watch", watch], ["learn", learn], ["deep", deep], ["practise", practise], ["prove", prove]] as [StepKind, S][]).map(([kind, [title, by, url, line, note]]) => ({ kind, title, by, url, line, note }));
const ocw = (path: string) => `https://ocw.mit.edu/courses/${path}/`;
const nptel = (what: string): S => ["NPTEL certification courses", "IITs and IISc, on SWAYAM", "https://onlinecourses.nptel.ac.in/", `Search for ${what}. Courses are free to join.`, "Only the optional exam for the certificate costs money. Check the current fee and dates."];

export const branches: Branch[] = [
  {
    slug: "ai", name: "AI and machine learning", short: "AI", group: "Computing", line: "Teach computers to learn from examples.",
    steps: steps(
      ["Neural networks", "3Blue1Brown, YouTube", "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", "See what happens inside a network before you read any formula."],
      ["Machine Learning Crash Course", "Google", "https://developers.google.com/machine-learning/crash-course", "Short lessons with exercises, made for beginners who know some Python."],
      ["Neural Networks: Zero to Hero", "Andrej Karpathy, YouTube", "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", "Build a small GPT from nothing, line by line."],
      ["Kaggle Learn", "Kaggle, by Google", "https://www.kaggle.com/learn", "Practise in the browser. Nothing to install."],
      ["AI Agents Course", "Hugging Face", "https://huggingface.co/learn/agents-course/unit0/introduction", "Finish with an agent that has to pass a test."]),
    mix: [["robotics", "Give a machine eyes and decisions"], ["biotech", "Find patterns in biology"]],
    ours: [["/foundations/", "21 modules, from a first neuron to agents"], ["/roles/eval-engineer/", "Eval engineer"], ["/roles/agent-harness-engineer/", "Agent harness engineer"]],
  },
  {
    slug: "web", name: "Web and app development", short: "Web and apps", group: "Computing", line: "Build things people can open today.",
    steps: steps(
      ["HTML and CSS for beginners", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=dX8396ZmSPk", "Make your first page while you watch."],
      ["The Odin Project", "Open source community", "https://www.theodinproject.com/", "A full path from zero to web developer, built around projects."],
      ["Full Stack Open", "University of Helsinki", "https://fullstackopen.com/en/", "Modern React, servers and databases, at university level."],
      ["Frontend Mentor", "Frontend Mentor", "https://www.frontendmentor.io/", "Real designs to rebuild. Some of them are paid."],
      ["Web certifications", "freeCodeCamp", "https://www.freecodecamp.org/learn/", "Free certificates that you earn by building projects."]),
    mix: [["ai", "Put a model behind a useful page"], ["blockchain", "Build the part that people touch"]],
    ours: [["/roles/open-source/", "Get your first pull request merged"], ["/earn/", "Find your first paying customer"]],
  },
  {
    slug: "software", name: "Computer science and software", short: "Software", group: "Computing", line: "Learn the ideas under every program.",
    steps: steps(
      ["Algorithms and data structures", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=8hly31xKli0", "The classic ideas, explained slowly."],
      ["CS50x", "Harvard", "https://cs50.harvard.edu/x/", "The best-known first course in computer science."],
      ["Introduction to Algorithms, 6.006", "MIT OpenCourseWare", ocw("6-006-introduction-to-algorithms-spring-2020"), "Lectures, problem sets and solutions."],
      ["Exercism", "Exercism, a non-profit", "https://exercism.org/", "Small exercises in many languages, with free mentoring."],
      ["Codeforces", "Codeforces", "https://codeforces.com/", "Regular contests with a public rating."]),
    mix: [["cloud", "Run what you build"], ["electronics", "See what the code runs on"]],
    ours: [["/roles/open-source/", "Read a long codebase"], ["/repos/", "Real projects, explained"]],
  },
  {
    slug: "data", name: "Data science and data engineering", short: "Data", group: "Computing", line: "Turn messy tables into decisions.",
    steps: steps(
      ["SQL for beginners", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=HXV3zeQKqGY", "The language that almost every data job asks for."],
      ["Python, Pandas and visualisation", "Kaggle Learn", "https://www.kaggle.com/learn", "Short courses that run in the browser."],
      ["Data Engineering Zoomcamp", "DataTalks.Club, GitHub", "https://github.com/DataTalksClub/data-engineering-zoomcamp", "Build real pipelines, with a final project."],
      ["SQLBolt", "SQLBolt", "https://sqlbolt.com/", "Quick interactive exercises, one idea at a time."],
      ["Kaggle competitions", "Kaggle", "https://www.kaggle.com/competitions", "Start with the ones marked Getting Started."]),
    mix: [["energy", "Forecast demand and output"], ["civil", "Read what sensors say about a bridge"]],
  },
  {
    slug: "cybersecurity", name: "Cybersecurity", short: "Security", group: "Computing", line: "Find the weak point before somebody else does.",
    steps: steps(
      ["Security+ video course", "Professor Messer", "https://www.professormesser.com/", "Free videos that cover the basics of the whole field."],
      ["Web Security Academy", "PortSwigger", "https://portswigger.net/web-security", "Free lessons and labs from the makers of Burp Suite."],
      ["Computer Systems Security, 6.858", "MIT OpenCourseWare", ocw("6-858-computer-systems-security-fall-2014"), "How secure systems are designed, and how they fail."],
      ["Bandit", "OverTheWire", "https://overthewire.org/wargames/bandit/", "A game that teaches the command line, level by level."],
      ["CyLab Security Academy", "Carnegie Mellon University", "https://picoctf.org/", "Free security challenges for beginners. It used to be called picoCTF."]),
    mix: [["cloud", "Most systems to protect live there"], ["blockchain", "One mistake can cost a fortune"]],
  },
  {
    slug: "cloud", name: "Cloud and infrastructure", short: "Cloud", group: "Computing", line: "Keep software running for everyone, all day.",
    steps: steps(
      ["Docker and Kubernetes fundamentals", "freeCodeCamp, YouTube", "https://www.youtube.com/watch?v=kTp5xUtcalw", "What containers are and why everybody uses them."],
      ["Introduction to DevOps and SRE, LFS162", "Linux Foundation", "https://training.linuxfoundation.org/training/introduction-to-devops-and-site-reliability-engineering-lfs162/", "A free course on how modern teams ship and run software."],
      ["The SRE books", "Google", "https://sre.google/books/", "How Google keeps large systems reliable. Free to read online."],
      ["Learn Kubernetes Basics", "Kubernetes documentation", "https://kubernetes.io/docs/tutorials/kubernetes-basics/", "Deploy, scale and update an app."],
      ["AWS Educate", "Amazon Web Services", "https://aws.amazon.com/education/awseducate/", "Free cloud labs and digital badges, from age 13."]),
    mix: [["ai", "Models need serious machines"], ["cybersecurity", "Reliable also means safe"]],
  },
  {
    slug: "blockchain", name: "Blockchain", short: "Blockchain", group: "Computing", line: "Build shared records that no single person owns.",
    steps: steps(
      ["Blockchain and Money, 15.S12", "MIT OpenCourseWare", ocw("15-s12-blockchain-and-money-fall-2018"), "Full lectures on what it is good for, and what it is not."],
      ["CryptoZombies", "CryptoZombies", "https://cryptozombies.io/", "Learn smart contracts by making a small game."],
      ["Cyfrin Updraft", "Cyfrin", "https://updraft.cyfrin.io/courses", "Free courses from the basics to contract security."],
      ["Ethernaut", "OpenZeppelin", "https://ethernaut.openzeppelin.com/", "Break contracts on purpose, so yours do not break."],
      ["ETHGlobal events", "ETHGlobal", "https://ethglobal.com/events", "Hackathons online and around the world."]),
    mix: [["cybersecurity", "Audits are a job of their own"], ["web", "Someone has to build the interface"]],
  },
  {
    slug: "civil", name: "Civil engineering", short: "Civil", group: "Engineering", line: "Bridges, buildings, roads and water.",
    steps: steps(
      ["Practical Engineering", "Grady Hillhouse, YouTube", "https://www.youtube.com/@PracticalEngineeringChannel", "A civil engineer shows how the things around you work, and why some fail."],
      ["Solid Mechanics, 1.050", "MIT OpenCourseWare", ocw("1-050-solid-mechanics-fall-2004"), "Forces, stress and strain: the base of every structure."],
      ["Design of Concrete Structures, 1.054", "MIT OpenCourseWare", ocw("1-054-mechanics-and-design-of-concrete-structures-spring-2004"), "How concrete behaves and how to design with it."],
      ["Free beam calculator", "SkyCiv", "https://skyciv.com/free-beam-calculator/", "Solve a beam by hand, then check yourself."],
      nptel("structural analysis, geotechnical or water resources")),
    mix: [["data", "Watch a structure with sensors"], ["energy", "Buildings use a large share of it"]],
  },
  {
    slug: "mechanical", name: "Mechanical engineering", short: "Mechanical", group: "Engineering", line: "Machines, motion, heat and materials.",
    steps: steps(
      ["The Efficient Engineer", "YouTube", "https://www.youtube.com/@TheEfficientEngineer", "Clear animations of stress, fluids, vibration and more."],
      ["Engineering Dynamics, 2.003SC", "MIT OpenCourseWare", ocw("2-003sc-engineering-dynamics-fall-2011"), "Made for studying alone, with videos and problems."],
      ["Design and Manufacturing I, 2.007", "MIT OpenCourseWare", ocw("2-007-design-and-manufacturing-i-spring-2009"), "How to design a machine that can really be built."],
      ["CAD Basics", "Onshape Learning Center", "https://www.onshape.com/en/education/student-resources", "Model real parts in the browser, in short free lessons."],
      ["Formula Bharat", "Formula Bharat", "https://www.formulabharat.com/", "University teams design, build and race a car.", "Registration for January 2027 is closed. The last one opened in April."]),
    mix: [["robotics", "Add motors, sensors and code"], ["aerospace", "The same physics, much lighter"]],
  },
  {
    slug: "electrical", name: "Electrical engineering", short: "Electrical", group: "Engineering", line: "Power, motors and the grid.",
    steps: steps(
      ["The Engineering Mindset", "YouTube", "https://www.youtube.com/@EngineeringMindset", "How motors, transformers and circuits work, shown visually."],
      ["Circuits and Electronics, 6.002", "MIT OpenCourseWare", ocw("6-002-circuits-and-electronics-spring-2007"), "Full lectures on the course where many engineers begin."],
      ["Electric Power Systems, 6.061", "MIT OpenCourseWare", ocw("6-061-introduction-to-electric-power-systems-spring-2011"), "Three-phase power, machines and the grid."],
      ["Circuit simulator", "Paul Falstad", "https://www.falstad.com/circuit/", "Draw a circuit and watch the current move."],
      nptel("power systems, machines or control")),
    mix: [["energy", "Solar and storage need the grid"], ["electronics", "From kilovolts to millivolts"]],
  },
  {
    slug: "electronics", name: "Electronics and chip design", short: "Electronics", group: "Engineering", line: "From a single transistor to a real chip.",
    steps: steps(
      ["Build an 8-bit computer", "Ben Eater, YouTube", "https://www.youtube.com/@BenEater", "A computer on breadboards, with every wire explained."],
      ["Nand to Tetris", "Nisan and Schocken", "https://www.nand2tetris.org/", "Start with one logic gate and end with a working computer."],
      ["FPGA and Verilog lessons", "Nandland", "https://nandland.com/", "Friendly lessons on digital design."],
      ["HDLBits", "HDLBits", "https://hdlbits.01xz.net/wiki/Main_Page", "Verilog exercises that are checked in the browser."],
      ["Tiny Tapeout", "Tiny Tapeout", "https://tinytapeout.com/", "Get your own small design made on a real chip.", "Learning is free. Making the chip costs money."]),
    mix: [["software", "Hardware people who can code are rare"], ["robotics", "Every robot needs a board"]],
  },
  {
    slug: "robotics", name: "Robotics", short: "Robotics", group: "Engineering", line: "Machines that sense, decide and move.",
    steps: steps(
      ["Build a robot with ROS", "Articulated Robotics, YouTube", "https://www.youtube.com/@ArticulatedRobotics", "One robot, built from the first part to self-driving."],
      ["ROS 2 tutorials", "Open Robotics", "https://docs.ros.org/en/jazzy/Tutorials.html", "The official start for the software most robots use."],
      ["Modern Robotics", "Northwestern University", "https://modernrobotics.northwestern.edu/", "A free book with videos on motion and control."],
      ["Webots", "Cyberbotics", "https://cyberbotics.com/", "A free simulator. No robot needed."],
      ["e-Yantra Robotics Competition", "IIT Bombay", "https://portal.e-yantra.org/", "A six-month project contest for college students in India.", "Registration for 2026-27 is closed. The last one opened in August."]),
    mix: [["ai", "Perception and planning"], ["mechanical", "Good robots start with good parts"]],
  },
  {
    slug: "aerospace", name: "Aerospace engineering", short: "Aerospace", group: "Engineering", line: "Things that fly, and things that leave.",
    steps: steps(
      ["Beginner's Guide to Aeronautics", "NASA Glenn Research Center", "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/", "Short pages and simulators on wings, engines and rockets."],
      ["Introduction to Aerospace Engineering, 16.00", "MIT OpenCourseWare", ocw("16-00-introduction-to-aerospace-engineering-and-design-spring-2003"), "The first-year overview, with a design project."],
      ["Unified Engineering, 16.01 to 16.04", "MIT OpenCourseWare", ocw("16-01-unified-engineering-i-ii-iii-iv-fall-2005-spring-2006"), "Structures, fluids, propulsion and signals together."],
      ["OpenRocket", "Open source project", "https://openrocket.info/", "Design a model rocket and simulate its flight."],
      ["NASA Space Apps Challenge", "NASA and partners", "https://www.spaceappschallenge.org/", "A free yearly hackathon for all ages, with open space data.", "The 2026 event is over. The 2027 dates are not out yet."]),
    mix: [["mechanical", "Loads, heat and vibration"], ["data", "Satellites send a lot of it"]],
  },
  {
    slug: "chemical", name: "Chemical engineering", short: "Chemical", group: "Engineering", line: "Turn raw materials into useful things, safely.",
    steps: steps(
      ["LearnChemE videos", "University of Colorado Boulder, YouTube", "https://www.youtube.com/@LearnChemE", "Short videos for most core courses."],
      ["LearnChemE", "University of Colorado Boulder", "https://learncheme.com/", "Self-study modules and interactive simulations."],
      ["Reaction Engineering, 10.37", "MIT OpenCourseWare", ocw("10-37-chemical-and-biological-reaction-engineering-spring-2007"), "How to design a reactor, with notes and exams."],
      ["DWSIM", "Open source project", "https://dwsim.org/", "A free simulator for chemical processes."],
      nptel("thermodynamics, mass transfer or process control")),
    mix: [["energy", "Batteries and hydrogen are chemistry"], ["biotech", "Cells can be reactors too"]],
  },
  {
    slug: "biotech", name: "Biotechnology", short: "Biotech", group: "Engineering", line: "Engineering with living things.",
    steps: steps(
      ["iBiology", "Science Communication Lab", "https://www.ibiology.org/", "Leading scientists explain their own work."],
      ["Fundamentals of Biology, 7.01SC", "MIT OpenCourseWare", ocw("7-01sc-fundamentals-of-biology-fall-2011"), "Made for studying alone, with videos and problems."],
      ["Computational and Systems Biology, 7.91J", "MIT OpenCourseWare", ocw("7-91j-foundations-of-computational-and-systems-biology-spring-2014"), "Genomes, proteins and the code behind them."],
      ["Rosalind", "Rosalind", "https://rosalind.info/problems/locations/", "Learn bioinformatics by solving small problems."],
      ["iGEM", "iGEM Foundation", "https://igem.org/", "Teams of students design living systems for real problems.", "Teams pay a fee, usually through a university or school."]),
    mix: [["ai", "Proteins, images and drug discovery"], ["chemical", "Scale it up from the lab"]],
  },
  {
    slug: "energy", name: "Energy and environment", short: "Energy", group: "Engineering", line: "Make power cleaner and use less of it.",
    steps: steps(
      ["Real Engineering", "YouTube", "https://www.youtube.com/@RealEngineering", "The engineering behind energy, transport and more."],
      ["Introduction to Sustainable Energy, 22.081J", "MIT OpenCourseWare", ocw("22-081j-introduction-to-sustainable-energy-fall-2010"), "Every major source compared, with numbers."],
      ["Fundamentals of Photovoltaics, 2.627", "MIT OpenCourseWare", ocw("2-627-fundamentals-of-photovoltaics-fall-2013"), "How a solar cell works, from the physics to the factory."],
      ["PVWatts calculator", "National Laboratory of the Rockies, US", "https://pvwatts.nlr.gov/", "Estimate what solar panels on your own roof would produce."],
      nptel("renewable energy, solar or environmental engineering")),
    mix: [["electrical", "Everything meets at the grid"], ["civil", "Dams, wind farms and efficient buildings"]],
  },
];

/** Day when every address was last tested by hand and by the link check. */
export const branchesTested = "26 December 2026";
export const branch = (slug: string) => branches.find((b) => b.slug === slug)!;
export const stepId = (b: Branch, s: BranchStep) => `tech/${b.slug}/${s.kind}`;
