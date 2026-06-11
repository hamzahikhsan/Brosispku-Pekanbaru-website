export default function SkeletonCard() {
  return (
    <div className="card overflow-hidden" aria-hidden="true">
      <div className="skeleton aspect-[4/5] w-full rounded-none" />
      <div className="flex flex-col gap-2 p-4">
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-2/3" />
        <div className="skeleton mt-2 h-3 w-1/2" />
      </div>
    </div>
  );
}
