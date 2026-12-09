import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { joinList } from "@/lib/join-list";

export function SignupForm() {
  const submit = useServerFn(joinList);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  if (done) {
    return (
      <div className="thanks">
        <h3>You're on the list.</h3>
        <p>Emily will write when the new music is ready.</p>
      </div>
    );
  }

  return (
    <form
      className="fields"
      onSubmit={async (event) => {
        event.preventDefault();
        setError("");
        setPending(true);
        const form = new FormData(event.currentTarget);
        try {
          await submit({
            data: {
              firstName: String(form.get("firstName") ?? ""),
              lastName: String(form.get("lastName") ?? ""),
              email: String(form.get("email") ?? ""),
              phone: String(form.get("phone") ?? ""),
            },
          });
          setDone(true);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
        } finally {
          setPending(false);
        }
      }}
    >
      <label>
        First name
        <input name="firstName" autoComplete="given-name" required />
      </label>
      <label>
        Last name
        <input name="lastName" autoComplete="family-name" required />
      </label>
      <label className="wide">
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="wide">
        <span>
          Phone <span style={{ letterSpacing: 0, textTransform: "none" }}>(optional)</span>
        </span>
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      {error ? <p className="form-error">{error}</p> : null}
      <div>
        <button className="btn" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Get an alert"}
        </button>
      </div>
    </form>
  );
}
