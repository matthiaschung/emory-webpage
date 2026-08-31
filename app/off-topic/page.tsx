import type { Metadata } from "next";

const Arrow = () => <span aria-hidden="true">↗</span>;

export const metadata: Metadata = {
  title: "Off-Topic | Low-Effort Sourdough Bread",
  description:
    "Easy, Low-Mess Sourdough Bread: a simple method for delicious bread with minimal mess and minimal effort."
};

const ingredients = [
  "3 cups bread flour",
  "2–3 teaspoons salt",
  "about ½ cup active sourdough starter",
  "1¼ cups warm water, about 105°F",
  "Rice flour, for dusting the bread"
];

const tools = [
  "Large mixing bowl",
  "Bowl scraper",
  "Proofing basket / banneton",
  "Scoring tool or bread lame",
  "Dutch oven with lid",
  "Reusable round baking sheet",
  "Cutting board",
  "Cooling rack"
];

const steps = [
  {
    title: "Mix the dough",
    do: [
      "Combine the flour and salt in a large mixing bowl.",
      "In a separate container, mix the warm water and sourdough starter. Pour the wet mixture into the dry ingredients and combine everything with a bowl scraper."
    ],
    tip: [
      "No kneading is necessary. Just mix until there is no significant dry flour left. The dough can still look rough and shaggy.",
      "For instance, for an olive or rosemary bread, simply add the olives or rosemary to the wet ingredients before combining wet and dry."
    ]
  },
  {
    title: "Stretch and fold",
    do: [
      "Leave the dough in the mixing bowl. Wet your hands with water, stretch one side of the dough upward, and fold it over the center. Rotate the bowl and repeat from all sides.",
      "Repeat every 15–30 minutes for several rounds."
    ],
    tip: [
      "Wet hands are the secret to keeping this low-mess. The dough sticks much less to wet fingers, and there is no need to flour the counter or even take the dough out of the bowl."
    ]
  },
  {
    title: "Let the dough rise",
    do: [
      "Leave the dough in the bowl and allow it to rise until it has noticeably increased in volume and looks lighter and airier."
    ],
    tip: [
      "Watch the dough, not just the clock. Fermentation depends on room temperature and humidity and can be quite different in summer and winter. In a warm kitchen, the dough may be ready considerably faster."
    ]
  },
  {
    title: "Shape the bread",
    do: [
      "Gently shape the dough into a round loaf, creating some tension across the outside without squeezing out all the air.",
      "Dust the outside of the bread with rice flour, then place it into the proofing basket."
    ],
    tip: [
      "The rice flour helps prevent sticking. There is no need to make the loaf perfectly shaped—the goal is good bread with minimal effort."
    ]
  },
  {
    title: "Refrigerate overnight",
    do: [
      "Cover the proofing basket and place it in the refrigerator for approximately 12–16 hours."
    ],
    tip: [
      "The overnight fermentation develops flavor and makes the cold dough easier to handle and score the next day."
    ]
  },
  {
    title: "Preheat",
    do: ["Place the Dutch oven with its lid in the oven and preheat to 500°F."],
    tip: ["Give the Dutch oven enough time to become thoroughly hot before baking."]
  },
  {
    title: "Flip and score",
    do: [
      "Place a reusable round baking sheet on top of the proofing basket and put a cutting board on top of the baking sheet.",
      "Hold everything together and flip it over. Remove the proofing basket.",
      "Score the top of the bread with a scoring tool or bread lame."
    ],
    tip: [
      "The cutting-board trick makes flipping the bread very easy. The loaf ends up sitting directly on the baking sheet, so you don't have to drop or maneuver the dough into a very hot Dutch oven."
    ]
  },
  {
    title: "Bake",
    do: [
      "Transfer the bread, together with the baking sheet, into the hot Dutch oven.",
      {
        lead: "Bake:",
        items: [
          "30 minutes at 500°F, covered",
          "Remove the lid and reduce the oven to 450°F",
          "Bake for approximately 15 more minutes, uncovered"
        ]
      }
    ],
    tip: [
      "The bread is ready when the crust is deeply golden and crisp. The uncovered portion of the bake develops the color and crust."
    ]
  },
  {
    title: "Cool",
    do: [
      "Remove the bread from the Dutch oven and place it on a wire cooling rack or grid. Let it cool before cutting."
    ],
    tip: [
      "The grid allows air to circulate underneath the loaf so the bottom cools properly instead of trapping steam.",
      "And resist cutting it immediately! Cutting sourdough while it is still very hot can make the inside seem gummy."
    ]
  }
];

export default function OffTopicPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="emory-bar">
          <div className="shell">
            <a href="https://www.emory.edu/" target="_blank" rel="noreferrer">
              Emory University <Arrow />
            </a>
            <span>Department of Mathematics</span>
          </div>
        </div>
        <div className="nav-shell shell">
          <a className="wordmark" href="/" aria-label="Matthias Chung, home">
            <span>Matthias</span> Chung
          </a>
          <nav aria-label="Main navigation">
            <a className="latent-link" href="/#latent-twins">
              Latent Twins <span>Coming soon</span>
            </a>
            <a href="/#research">Research</a>
            <a href="/#publications">Publications</a>
            <div className="nav-menu">
              <a href="/#about">About</a>
              <div className="nav-submenu" aria-label="About submenu">
                <a href="/#about">About Matthias</a>
                <a className="active-nav" href="/off-topic" aria-current="page">
                  Off-Topic
                </a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main id="main" className="sourdough-page">
        <section className="sourdough-hero">
          <div className="shell sourdough-hero-grid">
            <div className="sourdough-copy">
              <p className="kicker">Off-Topic · Low-mess baking</p>
              <div
                className="equation-title"
                aria-label="s hat equals arg min over s of e of s, where s is sourdough bread and e is effort"
              >
                <span className="equation-line">
                  ŝ = arg min<sub>s</sub> e(s)
                </span>
                <span className="equation-where">
                  where s = sourdough bread and e = effort
                </span>
              </div>
              <div className="formula-card" aria-label="Minimize sourdough effort">
                <span className="formula-box">
                  min<sub>sourdough</sub> <span aria-hidden="true">;</span>{" "}
                  effort(sourdough)
                </span>
              </div>
              <p className="intro">
                Easy, Low-Mess Sourdough Bread.
              </p>
              <div className="actions">
                <a className="button button-primary" href="#recipe">
                  Start the recipe <span aria-hidden="true">↓</span>
                </a>
                <a className="button button-light" href="/">
                  Back to homepage
                </a>
              </div>
            </div>

            <figure className="sourdough-illustration">
              <img
                src="/sourdough-hero.png"
                alt="Cartoon sourdough loaf on a kitchen counter with rosemary, olives, a banneton, and a blue Dutch oven."
                width="1536"
                height="1024"
              />
            </figure>
          </div>
        </section>

        <section className="sourdough-summary section" aria-label="Recipe overview">
          <div className="shell summary-grid">
            <article>
              <span className="summary-icon" aria-hidden="true">
                1
              </span>
              <h2>Ingredients</h2>
              <ul>
                {ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article>
              <span className="summary-icon" aria-hidden="true">
                2
              </span>
              <h2>Tools</h2>
              <ul>
                {tools.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="quick-method">
              <span className="summary-icon" aria-hidden="true">
                3
              </span>
              <h2>Method at a Glance</h2>
              <p>
                One bowl, wet hands, a few in-bowl folds, an overnight rest, an
                easy flip, and a covered bake in a hot Dutch oven.
              </p>
            </article>
          </div>
        </section>

        <section className="recipe-section section" id="recipe">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker">Recipe</p>
                <h2>Nine low-effort steps</h2>
              </div>
              <p>
                A simple sourdough method for delicious bread with minimal mess
                and minimal effort.
              </p>
            </div>

            <ol className="step-list">
              {steps.map((step, index) => (
                <li className="step-card" key={step.title}>
                  <div className="step-heading">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{step.title}</h3>
                  </div>
                  <div className="instruction-grid">
                    <div className="instruction-panel do-panel">
                      <strong>Do</strong>
                      {step.do.map((paragraph) =>
                        typeof paragraph === "string" ? (
                          <p key={paragraph}>{paragraph}</p>
                        ) : (
                          <div className="bake-list" key={paragraph.lead}>
                            <p>{paragraph.lead}</p>
                            <ul>
                              {paragraph.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )
                      )}
                    </div>
                    <div className="instruction-panel tip-panel">
                      <strong>Tip</strong>
                      {step.tip.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="philosophy section">
          <div className="shell philosophy-grid">
            <div>
              <p className="kicker light">Low-Effort Philosophy</p>
              <h2>Let the dough tell you when it is ready.</h2>
            </div>
            <div className="philosophy-copy">
              <p className="philosophy-mantra">
                One bowl. No kneading. Wet hands. Stretch and fold in the bowl.
                Overnight in the refrigerator. Easy flip. Bake.
              </p>
              <div className="formula-card formula-card-dark">
                <span>
                  min<sub>sourdough</sub> <span aria-hidden="true">;</span>{" "}
                  effort(sourdough)
                </span>
                <span className="subject-line">subject to delicious bread.</span>
              </div>
              <p>
                Room temperature and humidity will always introduce a little
                uncertainty—especially between summer and winter—so let the
                dough tell you when it is ready rather than relying entirely on
                fixed times.
              </p>
              <a className="button button-gold" href="/">
                Back to homepage
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="shell footer-grid">
          <div>
            <a className="wordmark footer-wordmark" href="/">
              <span>Matthias</span> Chung
            </a>
            <p>Professor of Mathematics</p>
          </div>
          <div>
            <h2>Contact</h2>
            <a href="mailto:matthias.chung@emory.edu">
              matthias.chung@emory.edu
            </a>
            <p>
              Emory University
              <br />
              400 Dowman Drive
              <br />
              Atlanta, Georgia 30322
            </p>
          </div>
          <div>
            <h2>Connect</h2>
            <a
              href="https://scholar.google.com/citations?user=tuWfj-UAAAAJ"
              target="_blank"
              rel="noreferrer"
            >
              Google Scholar <Arrow />
            </a>
            <a
              href="https://www.linkedin.com/in/matthias-chung-19b494146/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <Arrow />
            </a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© 2026 Matthias Chung</span>
          <span>Department of Mathematics · Emory University</span>
        </div>
      </footer>
    </>
  );
}
