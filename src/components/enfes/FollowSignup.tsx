import { useState, type FormEvent } from "react";

import { FOLLOW_SECTION } from "@/config/content";
import { FOLLOW_URL, SITE } from "@/config/site";

type State = "idle" | "sending" | "done" | "error";

/** "Where are you parked next?" email signup. Signups are kept in the owner app on enfes.com.au. */
export function FollowSignup() {
  const [state, setState] = useState<State>("idle");
  const [email, setEmail] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (form.get("website")) return; // spam trap, hidden from people
    setState("sending");
    try {
      const res = await fetch(FOLLOW_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "website" }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div data-reveal className="card-24 mx-auto mt-10 max-w-2xl bg-coral p-6 text-white md:p-8">
      <p className="font-display text-3xl md:text-4xl">{FOLLOW_SECTION.heading}</p>
      {state === "done" ? (
        <p className="mt-3 text-lg font-semibold" role="status">
          {FOLLOW_SECTION.done}
        </p>
      ) : (
        <>
          <p className="mt-2 text-white/90">{FOLLOW_SECTION.text}</p>
          <form onSubmit={submit} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="follow-email" className="sr-only">
              Email
            </label>
            <input
              id="follow-email"
              type="email"
              required
              autoComplete="email"
              placeholder="Your email"
              value={email}
              onChange={(ev) => setEmail(ev.target.value)}
              className="min-w-0 flex-1 rounded-full border-2 border-ink bg-white px-5 py-3 text-ink placeholder:text-ink/50 focus:outline-none focus:ring-2 focus:ring-ink"
            />
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              disabled={state === "sending"}
              className="pill hard-shadow bg-ink text-cream disabled:opacity-60"
            >
              {state === "sending" ? "Sending…" : FOLLOW_SECTION.button}
            </button>
          </form>
          {state === "error" && (
            <p className="mt-3 text-sm font-semibold" role="alert">
              {FOLLOW_SECTION.error}{" "}
              <a
                href={SITE.instagram}
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE.instagramHandle}
              </a>
            </p>
          )}
          <p className="mt-3 text-xs text-white/80">
            We only use your email for these updates.{" "}
            <a href={SITE.privacyUrl} className="underline">
              Privacy
            </a>
          </p>
        </>
      )}
    </div>
  );
}
