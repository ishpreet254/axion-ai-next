// One practical mission per career (draft). Each has deliverables and a simple rubric.
export const MISSIONS = {
  "software-developer": {
    title: "Build a small tool you would actually use",
    objective: "Create a working web page or script that solves one real problem for you or someone you know.",
    deliverables: ["A working version you can demonstrate", "A short README explaining what it does and how to run it", "Your code saved in a Git repository"],
    rubric: ["It works for the main use case", "Someone else can run it from your README", "You can explain how it works and one thing you would improve"],
  },
  "data-analyst": {
    title: "Three findings from a public dataset",
    objective: "Pick a small public dataset, clean it, and explain what it shows.",
    deliverables: ["Notes on what you cleaned and why", "Three charts, each with one sentence on what it shows", "A one-page summary that states the limits of your analysis"],
    rubric: ["Charts are labelled and readable", "Claims match what the data shows", "You state at least one limitation"],
  },
  "ml-engineer": {
    title: "Train and evaluate a simple classifier",
    objective: "Train a basic model on a public dataset and test it honestly.",
    deliverables: ["A notebook that trains a model", "Results measured on data the model did not train on", "A short note on where the model fails and why"],
    rubric: ["Training and test data are kept separate", "You report results honestly, including failures", "You can explain what the model learned in plain language"],
  },
  "security-analyst": {
    title: "Guided lab write-up",
    objective: "Complete a beginner guided lab on networking or Linux and explain what you learned.",
    deliverables: ["One completed beginner guided lab", "A write-up of the steps and what each step showed", "A short note on how the weakness could be prevented"],
    rubric: ["You only practise in labs you are allowed to use", "Steps are clear enough for someone else to follow", "You explain defence, not just attack"],
  },
  "robotics-engineer": {
    title: "Sensor-and-actuator prototype",
    objective: "Build a small circuit that senses something and responds.",
    deliverables: ["A working circuit with one sensor and one LED or motor", "Your commented code", "A photo or short video, plus a list of what went wrong along the way"],
    rubric: ["It responds to its sensor reliably", "Wiring and code are documented", "You can describe two problems you debugged"],
  },
  "ux-designer": {
    title: "Redesign and test one screen",
    objective: "Improve one screen of an app you use and check it with real people.",
    deliverables: ["A before-and-after of the screen", "Notes from at least two people trying it", "One change you made because of their feedback"],
    rubric: ["The redesign solves a problem you can name", "Feedback is recorded honestly", "You can explain your design choices"],
  },
  "product-manager": {
    title: "One-page product proposal",
    objective: "Identify a real user problem and propose what to build first.",
    deliverables: ["A description of the user problem with evidence", "A one-page proposal: what to build first and why", "Three risks and how you would test them"],
    rubric: ["The problem is specific, not vague", "Priorities are justified", "Risks are realistic"],
  },
  entrepreneur: {
    title: "Talk to five people with the problem",
    objective: "Test whether a problem is real before building anything.",
    deliverables: ["Notes from conversations with five people who have the problem", "A one-page description of the problem and your idea", "The smallest, cheapest test of your idea"],
    rubric: ["You listened more than you pitched", "What you heard changed or confirmed your idea", "The test is cheap and safe"],
  },
  "research-scientist": {
    title: "Summarise a research paper",
    objective: "Read one short paper and explain it to a non-expert.",
    deliverables: ["A summary of its question, method and findings", "A list of the paper's limits", "Three questions you would ask the authors"],
    rubric: ["The summary is in your own words", "The limits are specific", "A non-expert could follow it"],
  },
  "biomedical-engineer": {
    title: "Medical device explainer",
    objective: "Explain one medical device using reliable sources, and note them.",
    deliverables: ["A one-page explainer of the device", "A diagram of how it works", "A list of the risks and how they are managed"],
    rubric: ["The explanation is accurate and its sources are listed", "Risks and safety are covered", "A non-expert could follow it"],
  },
  educator: {
    title: "Teach a short lesson",
    objective: "Plan and teach a 10-minute lesson to a real person.",
    deliverables: ["A lesson plan with one clear learning goal", "The lesson taught to a real person", "The feedback you collected and what you would change"],
    rubric: ["The goal is clear and you checked it was met", "The explanation fits the learner", "You improved the lesson using feedback"],
  },
  "brand-strategist": {
    title: "Mini brand plan for a small business",
    objective: "Describe an audience and plan simple content for one month.",
    deliverables: ["A description of the audience", "Three draft posts or designs", "A simple one-month plan"],
    rubric: ["The content fits the audience", "The plan is realistic", "You say how you would tell if it worked"],
  },
};
