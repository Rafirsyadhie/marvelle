/** Shape of the flow while the saved reservation is being read. */
export function BookingSkeleton() {
  return (
    <div role="status" aria-label="Loading the reservation" className="animate-pulse motion-reduce:animate-none">
      <div className="grid grid-cols-4 gap-1.5 md:gap-3">
        {[0, 1, 2, 3].map((step) => (
          <div key={step} className="h-13 border-t-2 border-line pt-4">
            <div className="h-3 w-2/3 bg-cream" />
          </div>
        ))}
      </div>
      <div className="mt-10 grid gap-x-8 gap-y-14 lg:mt-14 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:pr-8">
          <div className="h-14 w-3/4 bg-cream" />
          <div className="mt-5 h-4 w-1/2 bg-cream" />
          <div className="mt-10 h-24 bg-cream" />
        </div>
        <div className="h-96 bg-cream lg:col-span-4" />
      </div>
    </div>
  );
}
