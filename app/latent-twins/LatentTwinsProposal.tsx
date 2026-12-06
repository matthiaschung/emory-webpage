"use client";

import { useState } from "react";
import styles from "./latent-twins.module.css";

const frontiers = [
  {
    id: "sciml",
    label: "Scientific machine learning",
    detail:
      "Latent Twins places learned representations inside a scientific pipeline: the coordinates are compact, but the questions remain those of prediction, simulation, and inference.",
    topics: ["Operator learning", "Physics-aware learning", "Generalization", "Data assimilation"]
  },
  {
    id: "inverse",
    label: "Inverse problems",
    detail:
      "Paired latent spaces connect measurements with the hidden quantities that produced them, creating fast surrogates for reconstruction and parameter estimation.",
    topics: ["Parameter estimation", "Regularization", "Reconstruction", "Sensor design"]
  },
  {
    id: "structure",
    label: "Physics and geometry",
    detail:
      "Physical laws can be transferred into the learned coordinates so that conservation, admissibility, and dissipative structure survive beyond the training trajectories.",
    topics: ["Conservation laws", "Latent constraints", "Structural defect", "Pullback geometry"]
  },
  {
    id: "rom",
    label: "Model reduction",
    detail:
      "The framework replaces expensive state-space evolution with a task-aware latent model while retaining a route back to the physical variables.",
    topics: ["Latent dynamics", "Nonlinear manifolds", "Reduced bases", "Fast surrogates"]
  },
  {
    id: "uq",
    label: "Uncertainty",
    detail:
      "Variational and sparse paired representations make ambiguity visible, allowing the latent model to describe plausible solutions rather than only a single estimate.",
    topics: ["Posterior learning", "Calibration", "Propagation", "Decision risk"]
  },
  {
    id: "applications",
    label: "Scientific applications",
    detail:
      "The same idea can be specialized to domains where observations are indirect and full simulations are costly—from medical and seismic imaging to atmospheric retrieval.",
    topics: ["Medical imaging", "Geophysics", "Remote sensing", "Weather and climate"]
  },
  {
    id: "dynamics",
    label: "Dynamical systems",
    detail:
      "Learning the evolution between arbitrary time-indexed states makes latent coordinates useful for forecasting, control, and long-time scientific simulation.",
    topics: ["ODEs and PDEs", "Multiscale systems", "Stability", "Control"]
  },
  {
    id: "linear-algebra",
    label: "Numerical linear algebra",
    detail:
      "Low-rank structure, scalable solvers, and matrix-free computation provide the numerical foundation for constructing and using the paired representations at scale.",
    topics: ["Low-rank structure", "Randomized methods", "Matrix-free computing", "Optimization"]
  }
] as const;

const rootPaper = {
  id: "latent-twins",
  year: "2026",
  label: "Foundational framework",
  shortTitle: "Latent Twins",
  title: "Latent Twins",
  citation: "Machine Learning: Science and Technology, 7(2), 025039 (2026)",
  authors: ["Matthias Chung", "Deepanshu Verma", "Max Collins", "Amit N. Subrahmanya", "Varuni Katti Sastry", "Vishwas Rao"],
  href: "https://doi.org/10.1088/2632-2153/ae538e",
  summary:
    "The foundational paper introduces Latent Twins as a unifying framework for building hidden surrogates of mathematical systems in learned coordinates. Modeling, inversion, model reduction, and operator approximation become instances of the same principle: learn a compact representation together with the operator that acts on it.",
  x: 50,
  y: 49
} as const;

const papers = [
  {
    id: "physics",
    year: "2027",
    label: "Physical structure",
    shortTitle: "Physics-conforming",
    title: "Physics-conforming Latent Twins",
    citation: "Computer Methods in Applied Mechanics and Engineering, 463, Part A, 119351 (2027)",
    authors: ["Matthias Chung", "Yutong Bu", "Deepanshu Verma"],
    href: "https://doi.org/10.1016/j.cma.2026.119351",
    summary:
      "This branch constrains the learned dynamics to preserve or dissipate selected physical quantities. It connects structure in the original state space with compatible latent constraints and studies how enforcing those constraints improves physical fidelity after decoding.",
    x: 16,
    y: 17
  },
  {
    id: "operator",
    year: "2026",
    label: "Flexible sensor layouts",
    shortTitle: "Latent Twin Operator",
    title: "Latent Twin Operator",
    citation: "arXiv preprint, 2609.35531 (2026)",
    authors: ["Deepanshu Verma", "Riley Chen", "Matthias Chung"],
    href: "https://arxiv.org/abs/2609.35531",
    summary:
      "The Latent Twin Operator learns a surrogate for time-dependent PDEs from sensors that can be placed at arbitrary locations. It advances the state directly between two times in latent space and predicts the resulting field on a chosen grid, which can differ from the observation grid.",
    x: 50,
    y: 17
  },
  {
    id: "stochastic",
    year: "2026",
    label: "Stochastic dynamics",
    shortTitle: "Stochastic Latent Twins",
    title: "Stochastic Latent Twins: Learning Stochastic Solution Operators",
    citation: "arXiv preprint, 2610.21084 (2026)",
    authors: ["Matthias Chung", "Jack Michael Solomon", "Deepanshu Verma"],
    href: "https://arxiv.org/abs/2610.21084",
    summary:
      "Stochastic Latent Twins learn how a distribution of possible states evolves between two times. A deterministic encoder and decoder represent the state, while a stochastic transition in latent space captures uncertainty. The framework supports direct probabilistic prediction and can enforce selected physical constraints.",
    x: 84,
    y: 17
  },
  {
    id: "vspair",
    year: "2026",
    label: "Uncertainty",
    shortTitle: "vsPAIR",
    title: "Variational Sparse Paired Autoencoders (vsPAIR)",
    citation: "Journal of Mathematical Imaging and Vision, 68, article 60 (2026)",
    authors: ["Jack Michael Solomon", "Rishi Leburu", "Matthias Chung"],
    href: "https://doi.org/10.1007/s10851-026-01345-2",
    summary:
      "vsPAIR extends the paired-representation idea to uncertainty-aware inversion. It couples a variational observation model with a sparse representation of the unknown quantity, producing fast estimates together with structured, interpretable uncertainty.",
    x: 50,
    y: 83
  },
  {
    id: "forum",
    year: "2026",
    label: "All-sky retrieval",
    shortTitle: "FORUM",
    title: "Latent twins: a framework for scene recognition and fast radiative transfer inversion in FORUM all-sky observations",
    citation: "Scientific Reports, 16, article 28131 (2026)",
    authors: ["Cristina Sgattoni", "Luca Sgheri", "Matthias Chung", "Michele Martinazzo"],
    href: "https://doi.org/10.1038/s41598-026-57822-6",
    summary:
      "Using simulated FORUM satellite observations, this study combines scene recognition with fast radiative-transfer inversion to retrieve atmospheric, cloud, and surface variables. The method can supply an initial estimate for a more expensive full-physics inversion.",
    x: 84,
    y: 49
  },
  {
    id: "iasi",
    year: "2026",
    label: "Clear-sky retrieval",
    shortTitle: "IASI",
    title: "Application of the Latent Twins Approach for Clear-Sky Retrieval from IASI Observations",
    citation: "arXiv preprint, 2608.27692 (2026)",
    authors: ["Michele Martinazzo", "Cristina Sgattoni", "Marco Menarini", "Chiara Zugarini", "Tiziano Maestri", "Luca Sgheri"],
    href: "https://arxiv.org/abs/2608.27692",
    summary:
      "This study applies the approach to real IASI satellite observations. After validation on synthetic radiances, the model retrieves atmospheric profiles and surface properties in clear-sky conditions while offering a quantitative indication of data quality.",
    x: 84,
    y: 83
  },
  {
    id: "latent-space-inference",
    year: "2026",
    label: "Inconsistent observations",
    shortTitle: "Latent-space inference",
    title: "Latent Space Inference via Paired Autoencoders",
    citation: "Journal of Mathematical Imaging and Vision, 68, article 50 (2026)",
    authors: ["Emma Hart", "Bas Peters", "Julianne Chung", "Matthias Chung"],
    href: "https://doi.org/10.1007/s10851-026-01334-5",
    summary:
      "This branch develops low-dimensional inference for partial, noisy, and out-of-distribution observations. The paired autoencoders first recover a consistent observation and then estimate the underlying parameters, with examples in tomography and seismic inversion.",
    x: 16,
    y: 83
  },
  {
    id: "bayes-risk",
    year: "2026",
    label: "Decision-aware inversion",
    shortTitle: "Bayes risk",
    title: "A Paired Autoencoder Framework for Inverse Problems via Bayes Risk Minimization",
    citation: "SIAM Journal on Scientific Computing, 48(2), C385–C414 (2026)",
    authors: ["Emma Hart", "Julianne Chung", "Matthias Chung"],
    href: "https://doi.org/10.1137/25M1726935",
    summary:
      "This work interprets paired autoencoders through Bayes risk and empirical Bayes risk minimization. Compression and inverse learning are separated but coordinated, yielding efficient forward and inverse surrogates with diagnostics for when a new prediction is likely to be reliable.",
    x: 16,
    y: 49
  }
] as const;

const publicationTree = [rootPaper, ...papers] as const;

const researchGroup = ["Deepanshu Verma", "Jack Michael Solomon", "Riley Chen", "Yutong Bu"].map((name) => ({
  name,
  works: publicationTree
    .filter((paper) => (paper.authors as readonly string[]).includes(name))
    .map((paper) => paper.shortTitle)
}));

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function LatentTwinsProposal({ homeHref = "/" }: { homeHref?: string }) {
  const [frontierIndex, setFrontierIndex] = useState(0);
  const [activePaper, setActivePaper] = useState<(typeof publicationTree)[number]>(rootPaper);
  const activeFrontier = frontiers[frontierIndex];

  const selectFrontier = (next: number) => {
    setFrontierIndex((next + frontiers.length) % frontiers.length);
  };

  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main">Skip to main content</a>

      <header className={styles.header}>
        <div className={styles.emoryBar}>
          <div className={styles.shell}>
            <a href="https://www.emory.edu/" target="_blank" rel="noreferrer">Emory University <Arrow /></a>
            <span>Department of Mathematics</span>
          </div>
        </div>
        <div className={`${styles.shell} ${styles.nav}`}>
          <a className={styles.wordmark} href={homeHref}><span>Matthias</span> Chung</a>
          <nav aria-label="Latent Twins navigation">
            <a href="#idea">The idea</a>
            <a href="#connections">Frontiers</a>
            <a href="#papers">Papers</a>
            <a href="#people">Research Group</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className={styles.hero} id="idea">
          <div className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>A research program in scientific machine learning</p>
              <h1>Latent <em>Twins</em></h1>
              <p className={styles.lede}>
                Paired, compact representations of a scientific system—built to connect models and observations without discarding the structure that makes either meaningful.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#papers">Explore the publication family <span aria-hidden="true">↓</span></a>
                <a className={styles.paperLink} href="https://arxiv.org/abs/2608.27692" target="_blank" rel="noreferrer">Newest branch <Arrow /></a>
              </div>
            </div>

            <figure className={styles.conceptPanel}>
              <figcaption>Two views of the same system</figcaption>
              <div
                className={styles.conceptDiagram}
                role="img"
                aria-label="A model state and observed data are each encoded into their own compact representation. Learned forward and inverse maps connect those two representations. Decoding brings the result back into the original model or observation space."
              >
                <div className={styles.conceptPhysical}>
                  <div className={styles.conceptField} />
                  <span>Model state</span>
                </div>
                <div className={styles.conceptPhysical}>
                  <div className={`${styles.conceptField} ${styles.conceptObservations}`} />
                  <span>Observed data</span>
                </div>
                <div className={styles.conceptConversion}>
                  <span>↓ Encode</span><span>↑ Decode</span>
                </div>
                <div className={styles.conceptConversion}>
                  <span>↓ Encode</span><span>↑ Decode</span>
                </div>
                <div className={styles.conceptLatent}>
                  <div className={styles.conceptCode}><i /><i /><i /></div>
                  <strong>Latent model</strong>
                  <div className={styles.conceptMapping}>
                    <span>Forward</span><i />
                    <i /><span>Inverse</span>
                  </div>
                  <div className={`${styles.conceptCode} ${styles.conceptDataCode}`}><i /><i /><i /></div>
                  <strong>Latent data</strong>
                </div>
              </div>
            </figure>
          </div>
        </section>

        <section className={styles.manifesto}>
          <div className={`${styles.shell} ${styles.manifestoGrid}`}>
            <p className={styles.kicker}>The central question</p>
            <blockquote>
              Can we learn the right coordinates for a scientific task—without losing the laws, geometry, and uncertainty that make the system meaningful?
            </blockquote>
          </div>
        </section>

        <section className={styles.connections} id="connections">
          <div className={styles.shell}>
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.kicker}>Research frontiers</p>
                <h2>Follow one connection at a time</h2>
              </div>
              <p>Move through the fields that meet in the Latent Twins framework. Each view keeps one question in focus.</p>
            </div>

            <div className={styles.frontierExplorer}>
              <article className={styles.frontierContent} key={activeFrontier.id} aria-live="polite">
                <p className={styles.frontierCount}>{String(frontierIndex + 1).padStart(2, "0")} / {String(frontiers.length).padStart(2, "0")}</p>
                <h3>{activeFrontier.label}</h3>
                <p className={styles.frontierDetail}>{activeFrontier.detail}</p>
                <ul>{activeFrontier.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
              </article>

              <div className={styles.frontierControls}>
                <button type="button" onClick={() => selectFrontier(frontierIndex - 1)} aria-label="Previous research frontier">←</button>
                <div className={styles.frontierDots} aria-label="Choose a research frontier">
                  {frontiers.map((frontier, index) => (
                    <button
                      key={frontier.id}
                      type="button"
                      className={index === frontierIndex ? styles.frontierDotActive : ""}
                      aria-label={frontier.label}
                      aria-pressed={index === frontierIndex}
                      onClick={() => selectFrontier(index)}
                    />
                  ))}
                </div>
                <button type="button" onClick={() => selectFrontier(frontierIndex + 1)} aria-label="Next research frontier">→</button>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.papers} id="papers">
          <div className={styles.shell}>
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.kicker}>Publication genealogy</p>
                <h2>A growing family of work</h2>
              </div>
              <p>Select a branch to see how it develops the original paper, then follow the link to the work itself.</p>
            </div>

            <div className={styles.publicationExplorer}>
              <div className={styles.publicationTree} role="group" aria-label="Latent Twins publication family tree">
                <svg className={styles.publicationLines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  {papers.map((paper) => (
                    <line
                      key={paper.id}
                      className={activePaper.id === paper.id ? styles.activeBranch : ""}
                      x1={rootPaper.x}
                      y1={rootPaper.y}
                      x2={paper.x}
                      y2={paper.y}
                    />
                  ))}
                </svg>

                <button
                  type="button"
                  className={`${styles.publicationRoot} ${activePaper.id === rootPaper.id ? styles.publicationActive : ""}`}
                  style={{ left: `${rootPaper.x}%`, top: `${rootPaper.y}%` }}
                  aria-pressed={activePaper.id === rootPaper.id}
                  onClick={() => setActivePaper(rootPaper)}
                >
                  <small>original</small><strong>Latent Twins</strong><span>2026</span>
                </button>

                {papers.map((paper) => (
                  <button
                    key={paper.id}
                    type="button"
                    className={`${styles.publicationNode} ${activePaper.id === paper.id ? styles.publicationActive : ""}`}
                    style={{ left: `${paper.x}%`, top: `${paper.y}%` }}
                    aria-pressed={activePaper.id === paper.id}
                    onClick={() => setActivePaper(paper)}
                  >
                    <small>{paper.label}</small><strong>{paper.shortTitle}</strong><span>{paper.year}</span>
                  </button>
                ))}
              </div>

              <aside className={styles.publicationDetail} key={activePaper.id} aria-live="polite">
                <p className={styles.detailEyebrow}>{activePaper.label} · {activePaper.year}</p>
                <h3>{activePaper.title}</h3>
                <p className={styles.publicationAuthors}>{activePaper.authors.join(" · ")}</p>
                <p>{activePaper.citation}</p>
                <p>{activePaper.summary}</p>
                <a href={activePaper.href} target="_blank" rel="noreferrer">Read the paper</a>
              </aside>
            </div>
          </div>
        </section>

        <section className={styles.people} id="people">
          <div className={styles.shell}>
            <div className={styles.sectionHeading}>
              <h2>Latent Twins Research Group</h2>
            </div>

            <div className={styles.peopleGrid}>
              {researchGroup.map((person) => (
                <article key={person.name} className={styles.person}>
                  <h3>{person.name}</h3>
                  <p>{person.works.join(" · ")}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.shell} ${styles.footerInner}`}>
          <a className={styles.wordmark} href={homeHref}><span>Matthias</span> Chung</a>
          <span>Latent Twins</span>
          <a href="mailto:matthias.chung@emory.edu">matthias.chung@emory.edu</a>
        </div>
      </footer>
    </div>
  );
}
