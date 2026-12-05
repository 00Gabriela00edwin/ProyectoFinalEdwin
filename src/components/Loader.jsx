const Loader = ({ text = "Cargando..." }) => (
  <section className="section">
    <div className="container status" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  </section>
);

export default Loader;
