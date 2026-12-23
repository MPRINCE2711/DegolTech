function Panel({ title, children }) {
  return (
    <section className="panel-box">
      <h3>{title}</h3>
      <div>{children}</div>
    </section>
  );
}

export default Panel;
