"use client";

import { useState } from "react";
import Link from "@/components/plain-link";

const ACCOUNT_ID = "1477594";

export const FORMS = {
  letters: "205005522892489834",
  stop: "205005523587695980",
} as const;

type Props = {
  formId: string;
  className?: string;
  label: string;
  inputId: string;
  buttonText?: string;
  thanks?: string;
};

export default function SubscribeForm({ formId, className, label, inputId, buttonText = "תכתבי לי", thanks = "קיבלתי. מכתב ראשון כבר בדרך אלייך." }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    if (typeof email !== "string" || !email) return;
    setState("sending");
    try {
      const body = new FormData();
      body.append("fields[email]", email);
      body.append("ml-submit", "1");
      body.append("anticsrf", "true");
      const response = await fetch(`https://assets.mailerlite.com/jsonp/${ACCOUNT_ID}/forms/${formId}/subscribe`, { method: "POST", body });
      const data = (await response.json().catch(() => ({}))) as { success?: boolean };
      if (!response.ok || data?.success === false) throw new Error("subscribe failed");
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") return <p className="subscribe-thanks" role="status">{thanks}</p>;

  return (
    <form className={className} onSubmit={submit}>
      <label htmlFor={inputId}>{label}</label>
      <div>
        <input id={inputId} name="email" type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" required dir="ltr"
          onInvalid={(e) => e.currentTarget.setCustomValidity(e.currentTarget.value ? "נראה שחסר משהו בכתובת. בדקי שיש בה @ ונקודה." : "רק כתובת מייל, ואני שולחת.")}
          onInput={(e) => e.currentTarget.setCustomValidity("")}
        />
        <button type="submit" disabled={state === "sending"}>{state === "sending" ? "שולחת…" : buttonText}</button>
      </div>
      <p className="subscribe-consent">ההרשמה היא הסכמה לקבל ממני מיילים. אפשר לעזוב בלחיצה. <Link href="/privacy">מה עושים עם המייל שלך</Link></p>
      {state === "error" && <p className="subscribe-error" role="alert">משהו לא עבד. אפשר לנסות שוב בעוד רגע.</p>}
    </form>
  );
}
