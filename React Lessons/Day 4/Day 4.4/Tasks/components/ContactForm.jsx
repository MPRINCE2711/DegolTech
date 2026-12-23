import { useState } from "react";
import FormField from "./FormField.jsx";
import SubmitButton from "./SubmitButton.jsx";

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.email.trim()) nextErrors.email = "Email is required.";
    if (!form.message.trim()) nextErrors.message = "Message is required.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmittedName("");
      return;
    }

    setSubmittedName(form.name.trim());
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="card">
      <h2>Exercise 1 — Contact Form</h2>
      <p className="muted">Rejects empty fields and greets the submitted name.</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <FormField
            id="contact-name"
            name="name"
            label="Name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="Your name"
          />
          <FormField
            id="contact-email"
            name="email"
            label="Email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="you@example.com"
          />
          <FormField
            id="contact-message"
            name="message"
            label="Message"
            error={errors.message}
            className="full-span"
          >
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className={errors.message ? "input-error" : ""}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
            />
          </FormField>
        </div>

        <SubmitButton label="Send Message" />
      </form>

      {submittedName && (
        <div className="success-box" role="status">
          Thanks, <strong>{submittedName}</strong>! Your message has been sent.
        </div>
      )}
    </section>
  );
}

export default ContactForm;
