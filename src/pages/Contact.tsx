import { FormEvent, useState } from "react";

const ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
  "cd2305b9-dc2d-4b79-ad67-dae6bd76d0fb";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!ACCESS_KEY) {
      setError("Form is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY.");
      setStatus("error");
      return;
    }

    if (String(data.get("botcheck") ?? "")) {
      setStatus("sent");
      return;
    }

    const needLabels: Record<string, string> = {
      build: "Build something new",
      improve: "Improve how we work",
      modernize: "Modernize existing systems",
      unsure: "Not sure yet",
    };
    const need = String(data.get("need") ?? "unsure");

    setStatus("sending");
    setError("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "New Buildwise project inquiry",
          from_name: "Buildwise site",
          name: data.get("name"),
          email: data.get("email"),
          need: needLabels[need] ?? need,
          message: data.get("problem"),
        }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not send the message.");
      }
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send the message.");
      setStatus("error");
    }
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

      {status === "sent" ? (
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
          <input className="hp" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {status === "error" && error ? (
            <p className="form__error" role="alert">
              {error}
            </p>
          ) : null}
          <button className="btn btn--solid" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Start a Project"}{" "}
            <span aria-hidden="true">→</span>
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
