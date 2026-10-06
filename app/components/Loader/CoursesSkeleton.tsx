"use client";

// Mirrors the Courses section + CourseCard layout exactly (same section
// padding, header row, grid breakpoints and card anatomy) so the swap from
// skeleton to real content doesn't shift or change shape.
const CourseCardSkeleton = () => (
  <div className="w-full h-full bg-white border border-gray-200 rounded-2xl p-2.5 sm:p-3 flex flex-col justify-between">
    <div>
      {/* Thumbnail */}
      <div className="w-full h-[110px] sm:h-[125px] lg:h-[135px] rounded-xl bg-gray-200" />
      {/* Sub tag badge */}
      <div className="mt-2 h-4 w-16 rounded-md bg-gray-200" />
      {/* Title (2 lines) */}
      <div className="mt-1 min-h-[30px] space-y-1.5 pt-0.5">
        <div className="h-3 w-full rounded bg-gray-200" />
        <div className="h-3 w-2/3 rounded bg-gray-200" />
      </div>
      {/* Subheading */}
      <div className="mt-1 h-2.5 w-4/5 rounded bg-gray-100" />
      {/* Rating & students */}
      <div className="flex items-center justify-between pt-2">
        <div className="h-3 w-20 rounded bg-gray-100" />
        <div className="h-3 w-14 rounded bg-gray-100" />
      </div>
    </div>
    {/* Footer row: price & lessons */}
    <div className="flex items-center justify-between pt-1.5 border-t border-gray-100 mt-1.5">
      <div className="h-3.5 w-12 rounded bg-gray-200" />
      <div className="h-3 w-14 rounded bg-gray-100" />
    </div>
  </div>
);

const CoursesSkeleton = ({ cards = 8 }: { cards?: number }) => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-sans animate-pulse">
      {/* Section header + "View All" link */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div className="space-y-2">
          <div className="h-6 sm:h-7 lg:h-8 w-64 sm:w-80 rounded-lg bg-gray-200" />
          <div className="h-3.5 w-56 sm:w-96 max-w-full rounded bg-gray-100" />
        </div>
        <div className="h-4 w-32 rounded bg-gray-200" />
      </div>

      {/* Same grid as the real course grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 items-stretch">
        {Array.from({ length: cards }).map((_, index) => (
          <CourseCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
};

export default CoursesSkeleton;
