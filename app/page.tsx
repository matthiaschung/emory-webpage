const Arrow = () => <span aria-hidden="true">↗</span>;

const publications = [
  {
    year: "2027",
    authors: "M. Chung, Y. Bu, D. Verma",
    title: "Physics-conforming Latent Twins",
    venue: "Computer Methods in Applied Mechanics and Engineering, 463, Part A, 119351",
    href: "https://doi.org/10.1016/j.cma.2026.119351"
  },
  {
    year: "2026",
    authors: "M. Chung, J. M. Solomon, D. Verma",
    title: "Stochastic Latent Twins: Learning Stochastic Solution Operators",
    venue: "arXiv preprint 2610.21084",
    href: "https://arxiv.org/abs/2610.21084"
  },
  {
    year: "2026",
    authors: "J. E. Darges, B. Maboudi Afkham, M. Chung",
    title: "Neural Optimal Design of Experiment for Inverse Problems",
    venue: "Journal of Mathematical Imaging and Vision, 68, 75",
    href: "https://doi.org/10.1007/s10851-026-01354-1"
  },
  {
    year: "2026",
    authors: "D. Verma, R. Chen, M. Chung",
    title: "Latent Twin Operator",
    venue: "arXiv preprint 2609.35531",
    href: "https://arxiv.org/abs/2609.35531"
  },
  {
    year: "2026",
    authors: "J. M. Solomon, R. Leburu, M. Chung",
    title:
      "Variational Sparse Paired Autoencoders (vsPAIR) for Inverse Problems and Uncertainty Quantification",
    venue: "Journal of Mathematical Imaging and Vision, 68, 60",
    href: "https://link.springer.com/article/10.1007/s10851-026-01345-2"
  },
  {
    year: "2026",
    authors:
      "Y. Yang, M. Naeem, M. van Assen, J. Yerly, D. Piccini, M. Stuber, J. Oshinski, M. Chung",
    title:
      "Accelerated reconstruction of 5D free-running MRI with variable projection-augmented Lagrangian (VPAL)",
    venue: "Magnetic Resonance Imaging, 129, 110643",
    href: "https://doi.org/10.1016/j.mri.2026.110643"
  },
  {
    year: "2026",
    authors: "M. Chung, D. Verma, M. Collins, et al.",
    title: "Latent Twins",
    venue: "Machine Learning: Science and Technology, 7(2), 025039",
    href: "https://iopscience.iop.org/article/10.1088/2632-2153/ae538e"
  },
  {
    year: "2026",
    authors: "E. Hart, J. Chung, M. Chung",
    title:
      "A Paired Autoencoder Framework for Inverse Problems via Bayes Risk Minimization",
    venue: "SIAM Journal on Scientific Computing, 48(2), C385–C414",
    href: "https://doi.org/10.1137/25M1726935"
  },
  {
    year: "2025",
    authors: "M. Chung, R. Archibald, P. Atzberger, J. M. Solomon",
    title: "Sparse L1-Autoencoders for Scientific Data Compression",
    venue: "Journal of Machine Learning for Modeling and Computing, 6(4)",
    href: "https://scholar.google.com/citations?user=tuWfj-UAAAAJ"
  }
];

export default function Home() {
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
          <a className="wordmark" href="#top" aria-label="Matthias Chung, home">
            <span>Matthias</span> Chung
          </a>
          <nav aria-label="Main navigation">
            <details className="nav-menu research-menu">
              <summary>Research</summary>
              <div className="nav-submenu" aria-label="Research submenu">
                <a href="#research">Research overview</a>
                <a href="/latent-twins">Latent Twins</a>
              </div>
            </details>
            <a href="#publications">Publications</a>
            <div className="nav-menu">
              <a href="#about">About</a>
              <div className="nav-submenu" aria-label="About submenu">
                <a href="#about">About Matthias</a>
                <a href="/off-topic">Off-Topic</a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="kicker">Mathematics · Scientific discovery · Learning</p>
              <h1>
                Mathematics for
                <br />
                <em>data and models.</em>
              </h1>
              <p className="intro">
                I am a Professor of Mathematics at Emory University.
                My research connects scientific machine learning, inverse
                problems, and numerical linear algebra to make complex systems
                more understandable and computable.
              </p>
              <div className="actions">
                <a className="button button-primary" href="#research">
                  Explore my research <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className="portrait-wrap">
              <div className="portrait-frame">
                <img
                  src="/tiaHeadshot-centered.png"
                  alt="Portrait of Matthias Chung"
                  width="1254"
                  height="1254"
                />
              </div>
              <div className="portrait-note">
                <span className="note-rule" />
                <p>
                  <strong>Matthias “Tia” Chung</strong>
                  Professor
                  <br />
                  Department of Mathematics
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="latent-twins" id="latent-twins">
          <div className="shell latent-grid">
            <div>
              <p className="kicker light">Research initiative</p>
              <h2>Latent Twins</h2>
            </div>
            <div className="latent-copy">
              <p>
                A new framework for learning compact surrogate models of
                complex physical systems—pairing representations so inference
                becomes faster, interpretable, and faithful to the governing
                science.
              </p>
              <div className="latent-actions">
                <a href="/latent-twins">Explore Latent Twins</a>
                <a
                  href="https://doi.org/10.1088/2632-2153/ae538e"
                  target="_blank"
                  rel="noreferrer"
                >
                  Read the original paper
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="research section" id="research">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker">Research</p>
                <h2>Structure, inference, and learning</h2>
              </div>
              <p>
                My group develops computational methods that bring mathematical
                structure into modern data-driven science.
              </p>
            </div>

            <div className="research-grid">
              <article className="research-card research-card-sciml featured">
                <div className="card-topline">
                  <span className="card-number">01</span>
                  <span className="card-page-status">
                    Research page (coming soon)
                  </span>
                </div>
                <h3>Scientific machine learning</h3>
                <p>
                  Model-aware learning methods that respect physical
                  constraints, reveal useful latent structure, and remain
                  dependable beyond the training data.
                </p>
                <div className="mini-tags">
                  <span>Latent Twins</span>
                  <span>Autoencoders</span>
                </div>
              </article>
              <article className="research-card research-card-inverse">
                <div className="card-topline">
                  <span className="card-number">02</span>
                  <span className="card-page-status">
                    Research page (coming soon)
                  </span>
                </div>
                <h3>Inverse problems</h3>
                <p>
                  Fast and robust inference from indirect, incomplete, or noisy
                  observations—with applications in imaging and the physical
                  sciences.
                </p>
                <div className="mini-tags">
                  <span>Imaging</span>
                  <span>Regularization</span>
                  <span>Uncertainty</span>
                </div>
              </article>
              <article className="research-card research-card-linear">
                <div className="card-topline">
                  <span className="card-number">03</span>
                  <span className="card-page-status">
                    Research page (coming soon)
                  </span>
                </div>
                <h3>Numerical linear algebra</h3>
                <p>
                  Randomized and structure-exploiting algorithms for
                  large-scale computation, regularization, and uncertainty
                  quantification.
                </p>
                <div className="mini-tags">
                  <span>Randomized methods</span>
                  <span>Low-rank models</span>
                  <span>Optimization</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="highlights section">
          <div className="shell">
            <div className="section-heading compact">
              <div>
                <p className="kicker">Current highlights</p>
                <h2>Recent activity</h2>
              </div>
            </div>
            <div className="highlights-grid">
              <article>
                <span className="highlight-year">2026</span>
                <h3>ICERM research visit</h3>
                <p>
                  Stochastic and Randomized Algorithms in Scientific Computing:
                  Foundations and Applications.
                </p>
              </article>
              <article>
                <span className="highlight-year">2025</span>
                <h3>J.T. Oden Faculty Fellowship</h3>
                <p>
                  Faculty fellowship at the Oden Institute for Computational
                  Engineering and Sciences, UT Austin.
                </p>
              </article>
              <article>
                <span className="highlight-year">2024–28</span>
                <h3>Collaborative research</h3>
                <p>
                  USDA-supported precision feeding research and an NSF REU in
                  computational mathematics for data science.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="publications section" id="publications">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker">Selected publications</p>
                <h2>Recent work</h2>
              </div>
              <a
                className="text-link"
                href="https://scholar.google.com/citations?user=tuWfj-UAAAAJ"
                target="_blank"
                rel="noreferrer"
              >
                Complete list on Google Scholar <Arrow />
              </a>
            </div>

            <ol className="publication-list">
              {publications.map((publication, index) => (
                <li key={publication.title}>
                  <span className="pub-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pub-main">
                    <p className="pub-authors">{publication.authors}</p>
                    <h3>
                      <a
                        href={publication.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {publication.title} <Arrow />
                      </a>
                    </h3>
                    <p className="pub-venue">{publication.venue}</p>
                  </div>
                  <span className="pub-year">{publication.year}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="shell about-grid">
            <div>
              <p className="kicker">About</p>
              <h2>Mathematics in conversation with science</h2>
            </div>
            <div className="about-copy">
              <p>
                Before joining Emory in 2022, I was an Associate Professor at
                Virginia Tech and an Alexander von Humboldt Fellow at TU
                Berlin. I received my doctorate in mathematics from the
                University of Lübeck.
              </p>
              <blockquote className="about-quote">
                <p>“Seek simplicity, and distrust it.”</p>
                <cite>Alfred North Whitehead</cite>
              </blockquote>
              <div className="about-links">
                <a
                  href="https://www.math.emory.edu/~mchun45/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Emory faculty profile <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="shell footer-grid">
          <div>
            <a className="wordmark footer-wordmark" href="#top">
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
