const Loader = ({ text = "Cargando..." }) => (
  <main>
    <div className="status" role="status" aria-live="polite">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  </main>
);

export default Loader;
