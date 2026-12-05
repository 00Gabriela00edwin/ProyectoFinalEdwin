const SkeletonCard = () => (
  <div className="card card--skeleton" aria-hidden="true">
    <div className="card__media skeleton" />
    <div className="card__body">
      <span className="skeleton skeleton--line" style={{ width: "40%" }} />
      <span className="skeleton skeleton--line" style={{ width: "75%", height: 22 }} />
      <span className="skeleton skeleton--line" style={{ width: "35%" }} />
    </div>
  </div>
);

export default SkeletonCard;
