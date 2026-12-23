// Day 4.4 exercise: validated registration and responsive form behavior.
import RegistrationForm from "./components/RegistrationForm.jsx";
import ContactForm from "./components/ContactForm.jsx";
import CharacterCounter from "./components/CharacterCounter.jsx";

function App() {
  return (
    <>
      <header className="app-header">
        <div className="inner">
          <h1>Day 4 — Controlled Forms &amp; Responsive Styling</h1>
          <p>
            Mobile-first forms with CSS variables, blur/submit validation, and
            accessibility
          </p>
        </div>
      </header>
      <main className="container">
        <RegistrationForm />
        <ContactForm />
        <CharacterCounter />
      </main>
    </>
  );
}

export default App;
