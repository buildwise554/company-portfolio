import { FormEvent, useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section className="contact">
      <header className="contact__intro">
        <p className="kicker kicker--dark">Contact</p>
        <h1 className="display display--lg">Tell us what you’re trying to solve.</h1>
        <p>
          Start a project, or book a short call. Either way, come with the
          problem — we’ll figure out the system around it.
        </p>
      </header>

      {sent ? (
        <p className="contact__thanks" role="status">
          Thanks. We’ll get back to you shortly.
        </p>
      ) : (
        <form className="form" onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            What do you need?
            <select name="need" defaultValue="build">
              <option value="build">Build something new</option>
              <option value="improve">Improve how we work</option>
              <option value="modernize">Modernize existing systems</option>
              <option value="unsure">Not sure yet</option>
            </select>
          </label>
          <label>
            The problem
            <textarea name="problem" rows={5} required placeholder="What are you trying to solve?" />
          </label>
          <button className="btn btn--solid" type="submit">
            Start a Project <span aria-hidden="true">→</span>
          </button>
        </form>
      )}

      <aside className="call" id="call">
        <h2>Book a Call</h2>
        <p>
          Prefer to talk first? Send a note with a time that works and we’ll
          confirm a 30-minute call.
        </p>
        <a className="btn btn--ghost" href="mailto:hello@buildwise.studio?subject=Book%20a%20call">
          hello@buildwise.studio
        </a>
      </aside>
    </section>
  );
}
