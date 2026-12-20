function Day1_2() {
  // Task 1: Personal Introduction Card
  const studentName = "Prince Mistry";
  const courseName = "Full-Stack Internship 2026";
  const currentTopic = "Day 1.2 — JSX & Rendering";
  const completedModules = 2;

  // Task 2: Shopping Bill Calculator
  const product = {
    name: "Keyboard",
    price: 750,
    quantity: 2,
    discount: 100,
  };
  const subtotal = product.price * product.quantity;
  const finalTotal = subtotal - product.discount;

  // Task 3: Student Result Card
  const result = {
    student: "Prince Mistry",
    subject: "React Fundamentals",
    marks: 84,
  };
  const isPassed = result.marks >= 40;

  // Task 5: Product Availability
  const products = [
    { id: 1, name: "Wireless Mouse", price: 599, available: true },
    { id: 2, name: "Mechanical Keyboard", price: 2499, available: false },
    { id: 3, name: "USB-C Hub", price: 1199, available: true },
    { id: 4, name: "Laptop Stand", price: 899, available: true },
  ];

  // Task 4, Task 6 & Final Assessment: Training Course Dashboard
  const courses = [
    { id: 1, title: "HTML Fundamentals", duration: "2 hours", level: "Beginner", completed: true },
    { id: 2, title: "CSS Fundamentals", duration: "3 hours", level: "Beginner", completed: true },
    { id: 3, title: "JavaScript Basics", duration: "4 hours", level: "Beginner", completed: false },
    { id: 4, title: "JSX", duration: "2 hours", level: "Intermediate", completed: false },
    { id: 5, title: "React Components", duration: "3 hours", level: "Intermediate", completed: false },
  ];

  const totalCourses = courses.length;
  const completedCourses = courses.filter((c) => c.completed).length;
  const pendingCourses = totalCourses - completedCourses;

  return (
    <>
      {/* Task 1: Personal Introduction Card */}
      <section className="exercise-card">
        <p className="eyebrow">Task 1 · JSX Variables & Expressions</p>
        <h2>Personal Introduction</h2>
        <p>
          <strong>Name:</strong> {studentName}
        </p>
        <p>
          <strong>Course:</strong> {courseName}
        </p>
        <p>
          <strong>Current Topic:</strong> {currentTopic}
        </p>
        <p>
          <strong>Completed Modules:</strong> {completedModules}
        </p>
        <p>
          {completedModules >= 1
            ? "Great start! Keep building momentum."
            : "Let's complete your first module today."}
        </p>
      </section>

      {/* Task 2: Shopping Bill Calculator */}
      <section className="exercise-card">
        <p className="eyebrow">Task 2 · JavaScript Calculations in JSX</p>
        <h2>Shopping Bill Calculator</h2>
        <p>Product: {product.name}</p>
        <p>Price: ₹{product.price} × {product.quantity}</p>
        <p>Subtotal: ₹{subtotal}</p>
        <p>Discount: ₹{product.discount}</p>
        <h3>Final Total: ₹{finalTotal}</h3>
      </section>

      {/* Task 3: Student Result Card */}
      <section className="exercise-card">
        <p className="eyebrow">Task 3 · Conditional Rendering</p>
        <h2>Student Result Card</h2>
        <p>
          <strong>{result.student}</strong> — {result.subject}
        </p>
        <p>Marks: {result.marks} / 100</p>
        <p>
          Status:{" "}
          <span className={`status-badge ${isPassed ? "status-available" : "status-out-of-stock"}`}>
            {isPassed ? "Passed" : "Failed"}
          </span>
        </p>
        {result.marks >= 80 && <p>Distinction achieved!</p>}
      </section>

      {/* Task 5: Product Availability */}
      <section className="exercise-card">
        <p className="eyebrow">Task 5 · Dynamic CSS Classes & map()</p>
        <h2>Product Availability</h2>
        <div className="topic-grid">
          {products.map((item) => (
            <article key={item.id} className="topic-card">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <span
                className={`status-badge ${
                  item.available ? "status-available" : "status-out-of-stock"
                }`}
              >
                {item.available ? "Available" : "Out of Stock"}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Task 4, Task 6 & Final Assessment: Training Course Dashboard */}
      <section className="exercise-card">
        <p className="eyebrow">Final Assessment · Training Course Dashboard</p>
        <h2>Welcome, {studentName}</h2>

        <div className="stats-row">
          <div className="topic-card">
            <h3>Total Courses</h3>
            <p>{totalCourses}</p>
          </div>
          <div className="topic-card">
            <h3>Completed</h3>
            <p>{completedCourses}</p>
          </div>
          <div className="topic-card">
            <h3>Pending</h3>
            <p>{pendingCourses}</p>
          </div>
        </div>

        {courses.length === 0 ? (
          <p className="empty-state">No courses available right now.</p>
        ) : (
          <div className="topic-grid">
            {courses.map((course) => (
              <article
                key={course.id}
                className={`topic-card ${
                  course.completed ? "course-completed" : "course-pending"
                }`}
              >
                <h3>{course.title}</h3>
                <p>Duration: {course.duration}</p>
                <p>Level: {course.level}</p>
                <span
                  className={`status-badge ${
                    course.completed ? "status-available" : "status-out-of-stock"
                  }`}
                >
                  {course.completed ? "Completed" : "Pending"}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Day1_2;
