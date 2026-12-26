/** Free YouTube courses for the shorter skill pages. Titles and channels were read from YouTube on 26 December 2026. */
type V = [title: string, by: string, long: string, why: string, url: string];
const list = (id: string) => `https://www.youtube.com/playlist?list=${id}`, chan = (x: string) => `https://www.youtube.com/@${x}`;
const g = (id: string, name: string, line: string, ...v: V[]) => ({ id, name, line, list: v.map(([title, by, long, why, url]) => ({ title, by, long, why, url })) });
const crash = (what: string, id: string, why: string): V => [what, "CrashCourse", "a playlist", why, list(id)];
const control: V = ["Classical control theory", "Brian Douglas", "a playlist", "Feedback drawn by hand, one idea at a time.", list("PLUMWjy5jgHK1NC52DXXrriwihVrYZKqjk")];
const engineering = crash("Engineering", "PL8dPuuaLjXtO4A_tL6DLZRotxEb114cMR", "Short tours of every field, with much on fluids, heat and reactors.");
const bootcamp: V = ["Control bootcamp", "Steve Brunton", "a playlist", "Modern control, with code. Take it after the basics.", list("PLMrJAkhIeNNR20Mz-VpzgfQs5zrYi085m")];

export const branchVideos: Record<string, ReturnType<typeof g>[]> = {
  ai: [g("start", "Start", "See it before you calculate it", ["Machine learning", "StatQuest with Josh Starmer", "a playlist", "Every model in small steps, with pictures.", list("PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF")]),
    g("deep", "Go deeper", "From the ideas to today's models", ["Deep dive into LLMs like ChatGPT", "Andrej Karpathy", "", "How a language model is really made.", "https://www.youtube.com/watch?v=7xTGNNLPyMI"])],
  software: [g("start", "Start", "The ideas under every program", crash("Computer science", "PL8dPuuaLjXtNlUrzyH5r6jN9ulIgZBpdo", "From switches to the internet, in short episodes."), ["Data structures", "mycodeschool", "a playlist", "Slow and clear, with drawings. A favourite before interviews.", list("PL2_aWCzGMAwI3W_JlcBbtYTwiQSsOTa6P")]),
    g("deep", "Go deeper", "A full university course", ["Introduction to algorithms, 6.006", "MIT OpenCourseWare", "a playlist", "Lectures and problem sessions together.", list("PLUl4u3cNGP63EdVPNLG3ToM6LaEUuStEY")])],
  blockchain: [g("start", "Start", "Understand it before you buy or build anything", ["But how does bitcoin actually work?", "3Blue1Brown", "", "You invent it yourself, step by step.", "https://www.youtube.com/watch?v=bBC-nXj3Ng4"]),
    g("deep", "Go deeper", "What it is good for, and what it is not", ["Blockchain and money, 15.S12", "MIT OpenCourseWare", "a playlist", "Calm lectures without the noise.", list("PLUl4u3cNGP63UUkfL0onkxF6MYgVa04Fn")])],
  civil: [g("start", "Start", "Forces first. Everything else stands on them", ["Statics and structural analysis", "Jeff Hanson", "a channel", "Worked problems with a teacher who enjoys it. Open his Statics playlist first.", chan("1234jhanson")], ["Statics and structures", "structurefree", "a channel", "Short examples of beams, frames and trusses.", chan("structurefree")]),
    g("deep", "Go deeper", "How engineers really decide", ["Structural engineering", "Brendan Hasty", "a channel", "A working engineer explains his choices.", chan("BrendanHasty")])],
  mechanical: [g("start", "Start", "See how machines move", ["How machines work", "Lesics", "a channel", "Clear 3D animations of engines, gears and turbines.", chan("LesicsEnglish")]),
    g("deep", "Go deeper", "The course that sorts out motion", ["Engineering dynamics, 2.003SC", "MIT OpenCourseWare", "a playlist", "Lectures and solved problems.", list("PLUl4u3cNGP62esZEwffjMAsEMW_YArxYC")], control)],
  electrical: [g("start", "Start", "From a battery to a motor", ["Electrical engineering basics", "The Engineering Mindset", "a playlist", "Animations of current, transformers and breakers.", list("PLWv9VM947MKi_7yJ0_FCfzTBXpQU-Qd3K")]),
    g("deep", "Go deeper", "Machines, circuits and control", ["Circuits, machines and electronics", "Jim Pytel", "a channel", "A patient college teacher. Many full courses.", chan("bigbadtech")], control)],
  electronics: [g("start", "Start", "Build a computer from single chips", ["Building an 8-bit breadboard computer", "Ben Eater", "a playlist", "Every wire has a reason, and he tells you.", list("PLowKtXNTBypGqImE405J2565dvjafglHU")]),
    g("deep", "Go deeper", "Theory from a patient teacher", ["Circuits and electronics", "Jim Pytel", "a channel", "Full courses, from resistors to amplifiers.", chan("bigbadtech")])],
  robotics: [g("start", "Start", "One robot, from the first part", ["Building a mobile robot", "Articulated Robotics", "a playlist", "Watch one video, then build that part.", list("PLunhqkrRNRhYAffV8JDiFOatQXuU-NnxT")]),
    g("deep", "Go deeper", "The mathematics behind the movement", ["Modern robotics, all videos", "Northwestern Robotics", "a playlist", "Goes with the free book.", list("PLggLP4f-rq02vX0OQQ5vrCxbJrzamYDfx")], bootcamp)],
  aerospace: [g("start", "Start", "Learn it the way pilots do", ["Private pilot ground school, 16.687", "MIT OpenCourseWare", "a playlist", "Lift, weather, engines and rules, from the pilot's seat.", list("PLUl4u3cNGP63cUdAG3v311Vl72ozOiK25")], ["Spaceflight", "Scott Manley", "a channel", "Rockets and orbits, explained by somebody who loves them.", chan("ScottManley")]),
    g("deep", "Go deeper", "How a whole aircraft fits together", ["Aircraft systems engineering, 16.885J", "MIT OpenCourseWare", "a playlist", "The Space Shuttle, explained by people who built and flew it.", list("PL35721A60B7B57386")])],
  chemical: [g("start", "Start", "The whole field in short episodes", engineering, ["Accident investigations", "USCSB", "a channel", "What went wrong in real plants. Few videos teach more.", chan("USCSB")]),
    g("deep", "Go deeper", "The theory you will use for years", ["Thermodynamics and kinetics, 5.60", "MIT OpenCourseWare", "a playlist", "Energy, balance and speed of reactions.", list("PLA62087102CC93765")], control)],
  biotech: [g("start", "Start", "From cells to bodies", crash("Biology", "PL3EED4C1D684D3ADF", "Fast and friendly. Pause often.")),
    g("deep", "Go deeper", "A real first-year course", ["Introductory biology, 7.016", "MIT OpenCourseWare", "a playlist", "Genes, proteins, cells and disease.", list("PLUl4u3cNGP63LmSVIVzy584-ZbjbJ-Y63")])],
  energy: [g("start", "Start", "Heat, power and machines", engineering, ["Electrical engineering basics", "The Engineering Mindset", "a playlist", "You will need it for every solar plant.", list("PLWv9VM947MKi_7yJ0_FCfzTBXpQU-Qd3K")]),
    g("deep", "Go deeper", "Follow the same idea to the grid", control)],
};
