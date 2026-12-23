// Day 1.4 exercise: reusable components, props, lists, and children.
import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WelcomePanel from "./components/WelcomePanel.jsx";
import ModuleCard from "./components/ModuleCard.jsx";
import ProfileCard from "./components/ProfileCard.jsx";
import CourseCatalogue from "./components/CourseCatalogue.jsx";
import Panel from "./components/Panel.jsx";
import StudentList from "./components/StudentList.jsx";
import { modules, profiles, courses, students } from "./data/learningData.js";

function App() {
  const [showEmptyCourses, setShowEmptyCourses] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);

  const completedCount = modules.filter(
    (module) => module.status === "Completed"
  ).length;

  const visibleCourses = showEmptyCourses ? [] : courses;

  return (
    <div className="app-shell">
      <Header
        title="MERN Stack Internship"
        subtitle="Internship Learning Dashboard — Day 1 Fundamentals"
      />

      <main className="main-content">
        <WelcomePanel
          learnerName="Prince"
          totalModules={modules.length}
          completedModules={completedCount}
        />

        {/* Section E: Practical Assessment — Learning Modules */}
        <section className="section-block">
          <h2 className="section-title">Learning Modules (Practical Assessment)</h2>
          <div className="card-grid">
            {modules.map((module) => (
              <ModuleCard
                key={module.id}
                title={module.title}
                duration={module.duration}
                status={module.status}
              />
            ))}
          </div>
        </section>

        {/* Q29: Personal Profile Card */}
        <section className="section-block">
          <h2 className="section-title">Q29 — Reusable Profile Cards</h2>
          <div className="card-grid">
            {profiles.map((profile) => (
              <ProfileCard
                key={profile.id}
                name={profile.name}
                role={profile.role}
                skills={profile.skills}
                completedCourses={profile.completedCourses}
              />
            ))}
          </div>
        </section>

        {/* Q30: Course Catalogue */}
        <section className="section-block">
          <div className="toolbar">
            <h2 className="section-title">
              Q30 — Course Catalogue
            </h2>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowEmptyCourses((prev) => !prev)}
            >
              {showEmptyCourses ? "Show Courses" : "Preview Empty State"}
            </button>
          </div>
          <CourseCatalogue courses={visibleCourses} />
        </section>

        {/* Q31: Reusable Panel using children */}
        <section className="section-block">
          <h2 className="section-title">Q31 — Reusable Panels (children prop)</h2>
          <div className="card-grid">
            <Panel title="Announcement">
              <p>
                Welcome to Day 1! Complete all JSX, component, and props
                exercises before moving to Day 2.
              </p>
            </Panel>
            <Panel title="Today's Checklist">
              <ul className="panel-list">
                <li>Vite + React setup</li>
                <li>JSX expressions &amp; fragments</li>
                <li>Reusable components &amp; props</li>
                <li>List rendering with stable keys</li>
              </ul>
              <button
                type="button"
                className="btn"
                onClick={() => setAcknowledged(true)}
              >
                {acknowledged ? "Checklist Reviewed" : "Mark Reviewed"}
              </button>
            </Panel>
          </div>
        </section>

        {/* Q32: Component Refactoring */}
        <section className="section-block">
          <h2 className="section-title">Q32 — Refactored Student Directory</h2>
          <StudentList students={students} />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
