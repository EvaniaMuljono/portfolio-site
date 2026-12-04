import { useState, type FormEvent } from "react";

/**
 * Contact form. Messages are delivered to Eva's inbox through Web3Forms (web3forms.com).
 * The access key is meant to be public (it only allows sending to the email it was created for).
 * Until a key is pasted below, the form falls back to opening the visitor's email app.
 */
const WEB3FORMS_KEY = "6b9762da-5f97-4c83-aea7-6628b06277a8";
const EMAIL = "evania.muljono8@gmail.com";

const TOPICS = ["Job opportunity", "Project help", "Something else"];

type Status = "idle" | "sending" | "sent" | "error";

const ContactForm = () => {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // hidden field only bots fill in

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = `Website: ${topic} from ${name}`;

    if (!WEB3FORMS_KEY) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: "evaniamuljono.com",
          name,
          email,
          topic,
          message,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
        setTopic(TOPICS[0]);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="cform sent" role="status">
        <span className="mono">Message sent</span>
        <p>Thank you. I&rsquo;ll be in touch soon.</p>
        <button type="button" className="btn line" onClick={() => setStatus("idle")}>Send another</button>
      </div>
    );
  }

  return (
    <form className="cform" onSubmit={onSubmit}>
      <span className="mono">Send a message</span>
      <div className="chips" role="radiogroup" aria-label="What is this about?">
        {TOPICS.map((t) => (
          <button
            type="button"
            key={t}
            role="radio"
            aria-checked={topic === t}
            className={`chip${topic === t ? " on" : ""}`}
            onClick={() => setTopic(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="two">
        <label>
          <span className="mono">Name</span>
          <input name="name" type="text" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          <span className="mono">Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
      </div>
      <label>
        <span className="mono">Message</span>
        <textarea name="message" rows={4} required maxLength={5000} placeholder="Tell me about the role or project." />
      </label>
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="send-row">
        <button type="submit" className="btn solid" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send"}
        </button>
        {status === "error" && (
          <span className="err" role="alert">
            That didn&rsquo;t go through. Email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </span>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
