import { useState } from "react";
import { useNavigate } from "react-router-dom";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 5) {
      nextErrors.message = "Message must be at least 5 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    navigate("/", {
      state: {
        contactMessage: `Thanks, ${form.name.trim()}! Your message was received successfully.`,
      },
    });
  };

  return (
    <section className="panel">
      <h1>Contact Us</h1>
      <p>
        Send us feedback about RecipeHub. Valid submissions redirect to the
        Home page with a confirmation message.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="c-name">Name</label>
          <input
            id="c-name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="c-email">Email</label>
          <input
            id="c-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="c-message">Message</label>
          <textarea
            id="c-message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
          />
          {errors.message && <p className="form-error">{errors.message}</p>}
        </div>

        <button type="submit" className="btn">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default ContactPage;
