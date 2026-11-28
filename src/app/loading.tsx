export default function Loading() {
  return (
    <div className="w-full bg-white">
      <div className="h-0.5 w-full overflow-hidden bg-slate-100">
        <div className="h-full w-1/3 animate-pulse bg-[#8F471F]" />
      </div>
      <div className="w-full px-4 py-16 sm:px-8 lg:px-12 xl:px-14">
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="h-6 w-48 animate-pulse rounded bg-slate-100" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-slate-100" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-slate-100" />
        </div>
      </div>
    </div>
  );
}

