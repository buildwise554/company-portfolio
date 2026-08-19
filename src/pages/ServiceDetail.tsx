import { Link } from "react-router-dom";
import { BuildArt, ImproveArt, ModernizeArt } from "../components/Art";

const catalog = {
  build: {
    n: "01",
    title: "Build",
    eyebrow: "Apps · MVPs · Web Platforms · SaaS · APIs · Internal Tools",
    headline: "Turn your idea into something real.",
    lead: "From an early idea to a working product, we help you plan, build and launch the technology behind it.",
    art: <BuildArt />,
    points: [
      "Product discovery and scope that stays honest about time and cost.",
      "MVPs that can actually ship — then grow without a rewrite.",
      "Web platforms, SaaS products, APIs and internal tools.",
      "Architecture that is simple enough to maintain and strong enough to scale.",
    ],
  },
  improve: {
    n: "02",
    title: "Improve",
    eyebrow: "Automation · AI Workflows · Integrations · Dashboards · Internal Systems",
    headline: "Make your business work better.",
    lead: "We find repetitive, disconnected or inefficient processes and build systems that make them simpler.",
    art: <ImproveArt />,
    points: [
      "Map the work people actually do, not the process on the wall.",
      "Automate the dull parts without hiding the important decisions.",
      "Connect tools so data stops living in five different places.",
      "Dashboards and internal systems that operators will actually use.",
    ],
  },
  modernize: {
    n: "03",
    title: "Modernize",
    eyebrow: "Legacy Modernization · Cloud · Infrastructure · Performance · Security",
    headline: "Make existing technology better.",
    lead: "We fix, upgrade and strengthen systems that are becoming slow, unreliable, difficult to maintain or hard to scale.",
    art: <ModernizeArt />,
    points: [
      "Stabilize what is already in production before adding more.",
      "Migrate infrastructure and reduce technical debt in stages.",
      "Improve performance where users actually feel it.",
      "Harden security without turning the team into a bottleneck.",
    ],
  },
} as const;

type Slug = keyof typeof catalog;

export default function ServiceDetail({ slug }: { slug: Slug }) {
  const service = catalog[slug];

  return (
    <article className="detail">
      <header className="detail__head">
        <p className="kicker">— {service.n} / {service.title}</p>
        <h1 className="display display--lg">{service.headline}</h1>
        <p className="detail__lead">{service.lead}</p>
        <p className="tags">{service.eyebrow}</p>
      </header>
      <div className="detail__art">{service.art}</div>
      <ul className="detail__points">
        {service.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <div className="hero__cta">
        <Link to="/contact" className="btn btn--solid">
          Start a Project <span aria-hidden="true">→</span>
        </Link>
        <Link to="/" className="btn btn--ghost">
          All work
        </Link>
      </div>
    </article>
  );
}
