function AboutPage() {
  return (
    <section className="panel">
      <h1>About RecipeHub</h1>
      <p>
        RecipeHub is a multi-page React application built for Day 7 of the
        DegolTech Full-Stack Internship 2026. It upgrades the Day 6 API Explorer
        with full client-side navigation using React Router.
      </p>
      <h2>Concepts Demonstrated</h2>
      <ul>
        <li>
          <code>BrowserRouter</code>, layout routes, and <code>Outlet</code>
        </li>
        <li>
          Active <code>NavLink</code> styling with <code>end</code> on Home
        </li>
        <li>
          Dynamic routes (<code>/recipes/:id</code>, <code>/users/:userId</code>)
          with <code>useParams</code> and <code>AbortController</code>
        </li>
        <li>
          URL-synced filters and search using <code>useSearchParams</code>
        </li>
        <li>
          Programmatic navigation and route state via <code>useNavigate</code>
        </li>
        <li>Catch-all 404 route and automatic scroll-to-top</li>
      </ul>
    </section>
  );
}

export default AboutPage;
