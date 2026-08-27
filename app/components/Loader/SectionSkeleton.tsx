"use client";

const SectionSkeleton = ({ rows = 3 }: { rows?: number }) => {
  return (
    <div className="w-[90%] 800px:w-[80%] m-auto py-8 animate-pulse">
      <div className="h-8 w-64 mx-auto rounded-lg bg-gray-200 mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="h-72 rounded-xl bg-gray-200 border border-gray-100"
          />
        ))}
      </div>
    </div>
  );
};

export default SectionSkeleton;
