import { Link } from "react-router-dom";
import { BuildArt, ImproveArt, ModernizeArt } from "../components/Art";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__panel">
          <div className="hero__eyebrow">
            <span>Technology consulting &amp; engineering</span>
            <span className="rule" />
          </div>
          <h1 className="hero__title">Buildwise</h1>
          <p className="hero__lead">
            Bring the problem.
            <br />
            We’ll build around it.
          </p>
          <p className="hero__copy">
            We help people and businesses build new products, improve how they
            work, and modernize the technology they already have.
          </p>
          <div className="hero__cta">
            <Link to="/contact" className="btn btn--solid">
              Start a Project <span aria-hidden="true">→</span>
            </Link>
            <Link to="/contact#call" className="btn btn--ghost">
              Book a Call
            </Link>
          </div>
          <div className="hero__chips">
            <span className="chip chip--fill">Build</span>
            <span className="chip chip--fill">Improve</span>
            <span className="chip">Modernize</span>
          </div>
          <div className="hero__badge" aria-hidden="true">
            B
          </div>
        </div>
      </section>

      <section className="band">
        <p className="kicker">How we work</p>
        <h2 className="display">Problem → System → Result</h2>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.n}>
              <span className="steps__n">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="services-split" id="work">
        <header className="section-head">
          <p className="kicker kicker--dark">What we do</p>
          <h2>Three ways we help.</h2>
        </header>
        <div className="cols">
          <article className="col">
            <p className="col__n">— 01</p>
            <h3>Build</h3>
            <p className="col__sub">Apps, MVPs &amp; platforms</p>
            <BuildArt />
            <p>
              Turn your idea into something real. From an early idea to a working
              product, we help you plan, build and launch the technology behind
              it.
            </p>
            <p className="tags">Apps · MVPs · Web Platforms · SaaS · APIs · Internal Tools</p>
            <Link to="/build" className="circle-link" aria-label="Explore Build">
              →
            </Link>
          </article>
          <article className="col">
            <p className="col__n">— 02</p>
            <h3>Improve</h3>
            <p className="col__sub">Automation &amp; internal systems</p>
            <ImproveArt />
            <p>
              Make your business work better. We find repetitive, disconnected or
              inefficient processes and build systems that make them simpler.
            </p>
            <p className="tags">Automation · AI Workflows · Integrations · Dashboards · Internal Systems</p>
            <Link to="/improve" className="circle-link" aria-label="Explore Improve">
              →
            </Link>
          </article>
          <article className="col">
            <p className="col__n">— 03</p>
            <h3>Modernize</h3>
            <p className="col__sub">Fix, scale &amp; secure</p>
            <ModernizeArt />
            <p>
              Make existing technology better. We fix, upgrade and strengthen
              systems that are becoming slow, unreliable, difficult to maintain
              or hard to scale.
            </p>
            <p className="tags">Legacy Modernization · Cloud · Infrastructure · Performance · Security</p>
            <Link to="/modernize" className="circle-link" aria-label="Explore Modernize">
              →
            </Link>
          </article>
        </div>
      </section>

      <section className="why">
        <p className="kicker">Why Buildwise</p>
        <h2 className="display display--lg">
          Technology should solve the problem — not become another one.
        </h2>
        <p className="why__copy">
          We combine software engineering, automation, infrastructure and
          security to build systems that are practical, reliable and designed
          around the people using them.
        </p>
        <ul className="who">
          <li>Individuals with ideas.</li>
          <li>Startups building products.</li>
          <li>Businesses improving operations.</li>
          <li>Teams modernizing existing systems.</li>
        </ul>
      </section>

      <section className="cta">
        <h2 className="display">Have something you want to build, improve or fix?</h2>
        <p>Tell us what you’re trying to solve.</p>
        <div className="hero__cta">
          <Link to="/contact" className="btn btn--solid">
            Start a Project <span aria-hidden="true">→</span>
          </Link>
          <span className="or">or</span>
          <Link to="/contact#call" className="btn btn--ghost">
            Book a Call
          </Link>
        </div>
      </section>
    </>
  );
}

const steps = [
  { n: "01", title: "Discover", copy: "Understand the problem." },
  { n: "02", title: "Design", copy: "Find the right solution." },
  { n: "03", title: "Build", copy: "Engineer the system." },
  { n: "04", title: "Improve", copy: "Measure, maintain and evolve it." },
];
