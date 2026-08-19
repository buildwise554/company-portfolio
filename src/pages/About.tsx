export default function About() {
  return (
    <article className="about">
      <p className="kicker kicker--dark">About</p>
      <h1 className="display display--lg">
        Technology should solve the problem — not become another one.
      </h1>
      <div className="about__grid">
        <p>
          Buildwise is a technology consulting and engineering studio. We work
          with individuals who have an idea, startups building a product, and
          teams that need their existing systems to work harder.
        </p>
        <p>
          The name is the brief. We build with care, we stay close to the
          actual problem, and we leave behind systems people can run — not
          another layer of complexity.
        </p>
        <p>
          That means software engineering, automation, infrastructure and
          security in one conversation. Practical, reliable, and designed
          around the people using it.
        </p>
      </div>
      <ul className="who who--light">
        <li>Individuals with ideas.</li>
        <li>Startups building products.</li>
        <li>Businesses improving operations.</li>
        <li>Teams modernizing existing systems.</li>
      </ul>
    </article>
  );
}
