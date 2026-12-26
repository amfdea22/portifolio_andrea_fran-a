import { type FormEvent, useState } from "react";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "../data/portfolio";
import Icon from "./Icon";

type SubmitState = "idle" | "submitting" | "sent" | "mailto";

export default function Contact() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setSubmitState("submitting");

    const isLocal =
      window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

    if (!isLocal) {
      try {
        const body = new URLSearchParams({
          "form-name": "contato",
          name,
          email,
          subject,
          message,
        }).toString();

        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });

        if (response.ok) {
          formElement.reset();
          setSubmitState("sent");
          return;
        }
      } catch {
        // Fallback gracioso para mailto caso o host estático não aceite POST
      }
    }

    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(
      `Olá, Andréa!\n\n${message}\n\nNome: ${name}\nE-mail: ${email}`,
    );
    setSubmitState("mailto");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;
  }

  return (
    <section className="section contact section-divider dot-grid-bg reveal" id="contato">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container contact-grid">
        <div className="contact-copy">
          <span className="eyebrow">05 / CONTATO</span>
          <h2>
            Vamos construir algo <span>relevante?</span>
          </h2>
          <p>
            Vamos conversar sobre tecnologia, arquitetura de sistemas ou oportunidades na sua
            equipe? Estou aberta a novos desafios.
          </p>

          <div className="contact-links">
            <div className="contact-email-row">
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <span className="contact-icon">
                  <Icon name="mail" />
                </span>
                <div>
                  <small>E-MAIL</small>
                  <strong>{CONTACT_EMAIL}</strong>
                </div>
              </a>
              <button
                aria-label="Copiar endereço de e-mail"
                className={`copy-button ${copied ? "is-copied" : ""}`}
                onClick={handleCopyEmail}
                type="button"
              >
                <Icon name={copied ? "check" : "copy"} />
                <span>{copied ? "Copiado!" : "Copiar"}</span>
              </button>
            </div>

            <a href={LINKEDIN_URL} rel="noreferrer" target="_blank">
              <span className="contact-icon">
                <Icon name="linkedin" />
              </span>
              <div>
                <small>LINKEDIN</small>
                <strong>linkedin.com/in/andreafranca422</strong>
              </div>
            </a>

            <a href={GITHUB_URL} rel="noreferrer" target="_blank">
              <span className="contact-icon">
                <Icon name="github" />
              </span>
              <div>
                <small>GITHUB</small>
                <strong>github.com/amfdea22</strong>
              </div>
            </a>
          </div>

          <div className="location">
            <Icon name="map" /> Recife, Pernambuco · Brasil
          </div>
        </div>

        <form
          className="contact-form"
          data-netlify="true"
          method="POST"
          name="contato"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
        >
          <input name="form-name" type="hidden" value="contato" />
          <p className="sr-only">
            <label>
              Não preencha este campo: <input name="bot-field" />
            </label>
          </p>

          <div className="field-row">
            <label>
              Nome
              <input autoComplete="name" name="name" placeholder="Seu nome" required />
            </label>
            <label>
              E-mail
              <input
                autoComplete="email"
                name="email"
                placeholder="voce@empresa.com"
                required
                type="email"
              />
            </label>
          </div>
          <label>
            Assunto
            <input name="subject" placeholder="Como posso ajudar?" required />
          </label>
          <label>
            Mensagem
            <textarea
              name="message"
              placeholder="Conte um pouco sobre o projeto ou oportunidade..."
              required
              rows={5}
            />
          </label>
          <button
            className="button primary-button submit-button"
            disabled={submitState === "submitting"}
            type="submit"
          >
            {submitState === "submitting" ? "Enviando..." : "Enviar mensagem"}{" "}
            <Icon name="send" />
          </button>

          {submitState === "sent" && (
            <p className="form-status" role="status">
              Mensagem enviada com sucesso! Responderei em breve.
            </p>
          )}
          {submitState === "mailto" && (
            <p className="form-status" role="status">
              Seu aplicativo de e-mail foi aberto para concluir o envio — ou use o botão "Copiar" ao
              lado do e-mail.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
