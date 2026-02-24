import "./LoadingSkeleton.css";

export const LoadingSkeleton = () => {
  return (
    <div className="loading-container">
      <div className="skeleton-table">
        <div className="skeleton-header">
          <div className="skeleton-cell skeleton-shimmer"></div>
          <div className="skeleton-cell skeleton-shimmer"></div>
          <div className="skeleton-cell skeleton-shimmer"></div>
          <div className="skeleton-cell skeleton-shimmer"></div>
          <div className="skeleton-cell skeleton-shimmer"></div>
        </div>
        {[...Array(5)].map((_, index) => (
          <div key={index} className="skeleton-row">
            <div className="skeleton-cell skeleton-shimmer"></div>
            <div className="skeleton-cell skeleton-shimmer"></div>
            <div className="skeleton-cell skeleton-shimmer"></div>
            <div className="skeleton-cell skeleton-shimmer"></div>
            <div className="skeleton-cell skeleton-shimmer"></div>
          </div>
        ))}
      </div>
    </div>
  );
};
