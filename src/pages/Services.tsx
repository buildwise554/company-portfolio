import { Link } from "react-router-dom";
import { BuildArt, ImproveArt, ModernizeArt } from "../components/Art";

export default function Services() {
  return (
    <section className="page services-split services-split--page">
      <header className="page-head">
        <p className="kicker kicker--dark">Services</p>
        <h1>Build. Improve. Modernize.</h1>
      </header>
      <div className="cols">
        <article className="col">
          <p className="col__n">— 01</p>
          <h3>Build</h3>
          <p className="col__sub">Apps, MVPs &amp; platforms</p>
          <BuildArt />
          <p>
            We turn ideas into products. From MVPs to scalable platforms, we
            build with clean architecture and user value at the center.
          </p>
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
            We streamline operations with smart automation and custom systems
            that reduce manual work and drive measurable impact.
          </p>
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
            We modernize legacy systems, improve performance, and strengthen
            security so your technology can scale with confidence.
          </p>
          <Link to="/modernize" className="circle-link" aria-label="Explore Modernize">
            →
          </Link>
        </article>
      </div>
      <p className="page-foot">
        Technology built around <strong>real problems.</strong>
      </p>
    </section>
  );
}
