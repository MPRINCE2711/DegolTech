import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import LearningGoals from "./LearningGoals.jsx";
import WelcomeSection from "./WelcomeSection.jsx";

const goals = ["Practice JSX", "Build reusable components", "Use React state"];

// Day 1.1 Task 4: compose the page from four separate components.
export default function Task4() {
  return (
    <>
      <Header />
      <WelcomeSection name="Prince" role="Full Stack Intern" />
      <LearningGoals goals={goals} />
      <Footer />
    </>
  );
}
