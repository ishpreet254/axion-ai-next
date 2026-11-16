const ICON_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "lux-icon",
};

const FEATURES = [
  {
    title: "Strengths snapshot",
    copy: "A clear view of your interests and working style, built from your own answers.",
    live: true,
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      </svg>
    ),
  },
  {
    title: "Career exploration",
    copy: "Compare several paths side by side, each with the reasons behind it.",
    live: true,
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="9" />
        <path d="M15.5 8.5l-2 5-5 2 2-5z" />
      </svg>
    ),
  },
  {
    title: "Skill gaps",
    copy: "See what each path asks for and where to start building.",
    live: false,
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M5 20v-8M12 20V5M19 20v-5M3 20h18" />
      </svg>
    ),
  },
  {
    title: "Practical missions",
    copy: "Learn by making real things, and keep the evidence of what you built.",
    live: false,
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <h2>THE INTELLIGENCE ENGINE</h2>
      <p>Four tools that turn curiosity into a plan you can follow.</p>

      <div className="feature-grid">
        {FEATURES.map((feature) => (
          <div className="lux-card" key={feature.title}>
            {feature.icon}
            <h3>{feature.title}</h3>
            <p>{feature.copy}</p>
            <span className={`status${feature.live ? " live" : ""}`}>
              {feature.live ? "Available now" : "In development"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
