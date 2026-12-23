import { useState } from "react";

export default function FormsAndValidation() {
  const [email, setEmail] = useState("");
  const isValid = email.includes("@");

  return (
    <section>
      <h2>Day 4.1 - Forms and Validation</h2>
      <label>
        Email
        <input value={email} onChange={(event) => setEmail(event.target.value)} />
      </label>
      {email && <p>{isValid ? "Email looks valid." : "Add an @ sign."}</p>}
    </section>
  );
}
