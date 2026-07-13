const SkeletonCard = () => (
  <div className="rounded-2xl overflow-hidden glass">
    <div className="skeleton h-56 w-full" />
    <div className="p-5 space-y-3">
      <div className="skeleton h-5 w-3/4 rounded" />
      <div className="skeleton h-4 w-1/2 rounded" />
      <div className="skeleton h-4 w-1/3 rounded" />
    </div>
  </div>
);

export default SkeletonCard;
