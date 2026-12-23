function Header({ title = "MERN Stack Internship", subtitle = "Day 1 — React Fundamentals Dashboard" }) {
  return (
    <header className="site-header">
      <div className="inner">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <span className="header-badge">Day 01</span>
      </div>
    </header>
  );
}

export default Header;
