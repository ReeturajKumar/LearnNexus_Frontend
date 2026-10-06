/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { FC, useEffect, useMemo, useState } from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FaStarHalfStroke } from "react-icons/fa6";
import { FiCheck, FiChevronDown, FiChevronUp } from "react-icons/fi"
// ─────────────────────────────────────────────────────────────────────────

export type CourseFilterState = {
  rating: number | null;
  durations: string[];
  categories: string[];
  levels: string[];
  price: string[]; // "free" | "paid"
};

export const defaultCourseFilters: CourseFilterState = {
  rating: null,
  durations: [],
  categories: [],
  levels: [],
  price: [],
};

export const hasActiveCourseFilters = (filters: CourseFilterState) =>
  filters.rating !== null ||
  filters.durations.length > 0 ||
  filters.categories.length > 0 ||
  filters.levels.length > 0 ||
  filters.price.length > 0;

const RATING_TIERS = [4.5, 4, 3.5, 3];

const DURATION_BUCKETS = [
  { key: "0-1", label: "0-1 Hour", test: (h: number) => h <= 1 },
  { key: "1-3", label: "1-3 Hours", test: (h: number) => h > 1 && h <= 3 },
  { key: "3-6", label: "3-6 Hours", test: (h: number) => h > 3 && h <= 6 },
  { key: "6-17", label: "6-17 Hours", test: (h: number) => h > 6 && h <= 17 },
  { key: "17+", label: "17+ Hours", test: (h: number) => h > 17 },
] as const;

// One currently-applied filter, ready to be shown as a removable chip.
// `facet` + `value` are all a caller needs to take it back off again --
// see removeCourseFilter below.
export type ActiveCourseFilter = {
  key: string;
  label: string;
  facet: keyof CourseFilterState;
  value: string | number;
};

// Flattens the filter state into a display list, so the labels used on the
// chips ("1-3 Hours", "4.5 & up") stay the same ones the panel itself uses.
export const describeActiveCourseFilters = (
  filters: CourseFilterState
): ActiveCourseFilter[] => {
  const chips: ActiveCourseFilter[] = [];

  if (filters.rating !== null) {
    chips.push({
      key: `rating-${filters.rating}`,
      label: `${filters.rating} & up`,
      facet: "rating",
      value: filters.rating,
    });
  }

  filters.categories.forEach((value) =>
    chips.push({ key: `categories-${value}`, label: value, facet: "categories", value })
  );

  filters.durations.forEach((value) =>
    chips.push({
      key: `durations-${value}`,
      label: DURATION_BUCKETS.find((b) => b.key === value)?.label || value,
      facet: "durations",
      value,
    })
  );

  filters.levels.forEach((value) =>
    chips.push({ key: `levels-${value}`, label: value, facet: "levels", value })
  );

  filters.price.forEach((value) =>
    chips.push({
      key: `price-${value}`,
      label: value === "free" ? "Free" : "Paid",
      facet: "price",
      value,
    })
  );

  return chips;
};

// Returns `filters` with the one chip's selection taken back out.
export const removeCourseFilter = (
  filters: CourseFilterState,
  chip: ActiveCourseFilter
): CourseFilterState => {
  if (chip.facet === "rating") {
    return { ...filters, rating: null };
  }
  return {
    ...filters,
    [chip.facet]: (filters[chip.facet] as string[]).filter((v) => v !== chip.value),
  };
};

// courseData[].videoLength is authored in minutes.
const getTotalHours = (course: any) => {
  const lessons = Array.isArray(course?.courseData) ? course.courseData : [];
  const minutes = lessons.reduce(
    (sum: number, lesson: any) => sum + (Number(lesson?.videoLength) || 0),
    0
  );
  return minutes / 60;
};

const bucketKeyFor = (hours: number) =>
  (DURATION_BUCKETS.find((b) => b.test(hours)) ?? DURATION_BUCKETS[DURATION_BUCKETS.length - 1]).key;

type FacetKey = keyof CourseFilterState | null;

// Applies every active filter to `courses`, except the one named by
// `except`. Used two ways: with except=null to get the actual filtered
// result set, and with except="<facet>" to compute that facet's own
// option counts as if it weren't applied yet -- so checking "Beginner"
// under Level still shows real counts for the other Levels, the same
// faceted-search behaviour real e-commerce filters use.
export const applyCourseFilters = (
  courses: any[],
  filters: CourseFilterState,
  except: FacetKey = null
) => {
  return (courses || []).filter((course) => {
    if (except !== "rating" && filters.rating) {
      if (!(Number(course?.ratings) >= filters.rating)) return false;
    }
    if (except !== "durations" && filters.durations.length > 0) {
      if (!filters.durations.includes(bucketKeyFor(getTotalHours(course)))) return false;
    }
    if (except !== "categories" && filters.categories.length > 0) {
      if (!filters.categories.includes(course?.categories)) return false;
    }
    if (except !== "levels" && filters.levels.length > 0) {
      if (!filters.levels.includes(course?.level)) return false;
    }
    if (except !== "price" && filters.price.length > 0) {
      const isFree = Number(course?.price) === 0;
      if (isFree && !filters.price.includes("free")) return false;
      if (!isFree && !filters.price.includes("paid")) return false;
    }
    return true;
  });
};

const splitParam = (value: string | null | undefined) =>
  value ? value.split(",").filter(Boolean) : [];

export const parseCourseFiltersFromParams = (params: URLSearchParams): CourseFilterState => ({
  rating: params.get("rating") ? Number(params.get("rating")) : null,
  durations: splitParam(params.get("durations")),
  categories: splitParam(params.get("categories")),
  levels: splitParam(params.get("levels")),
  price: splitParam(params.get("price")),
});

// Writes `filters` onto a copy of `base` (so unrelated params like ?title=
// survive) and returns the new URLSearchParams.
export const writeCourseFiltersToParams = (
  base: URLSearchParams,
  filters: CourseFilterState
) => {
  const params = new URLSearchParams(base.toString());
  const setOrDelete = (key: string, values: string[]) => {
    if (values.length > 0) params.set(key, values.join(","));
    else params.delete(key);
  };
  if (filters.rating) params.set("rating", String(filters.rating));
  else params.delete("rating");
  setOrDelete("durations", filters.durations);
  setOrDelete("categories", filters.categories);
  setOrDelete("levels", filters.levels);
  setOrDelete("price", filters.price);
  return params;
};

// ── Small presentational bits ──────────────────────────────────────────

const MiniStars: FC<{ value: number }> = ({ value }) => {
  const items = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(value)) {
      items.push(<AiFillStar key={i} size={12} className="text-yellow-500" />);
    } else if (i === Math.ceil(value) && !Number.isInteger(value)) {
      items.push(<FaStarHalfStroke key={i} size={11} className="text-yellow-500" />);
    } else {
      items.push(<AiOutlineStar key={i} size={12} className="text-gray-300" />);
    }
  }
  return <span className="flex items-center gap-[1px] flex-shrink-0">{items}</span>;
};

const CheckMark: FC<{ checked: boolean }> = ({ checked }) => (
  <span
    className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${checked
      ? "bg-[#8f9785] border-[#8f9785]"
      : "border-gray-300 bg-white group-hover:border-gray-400"
      }`}
  >
    {checked && <FiCheck size={11} strokeWidth={3} className="text-white" />}
  </span>
);

const CheckboxRow: FC<{
  checked: boolean;
  onToggle: () => void;
  label: string;
  count: number;
}> = ({ checked, onToggle, label, count }) => (
  <label className="flex items-center gap-2 cursor-pointer group select-none py-0.5">
    <input type="checkbox" className="sr-only" checked={checked} onChange={onToggle} />
    <CheckMark checked={checked} />
    <span className="text-xs text-gray-700 font-medium group-hover:text-black transition-colors flex-1 truncate">
      {label}
    </span>
    <span className="text-[11px] text-gray-400 flex-shrink-0">({count.toLocaleString()})</span>
  </label>
);

const RadioRow: FC<{ checked: boolean; onToggle: () => void; tier: number; count: number }> = ({
  checked,
  onToggle,
  tier,
  count,
}) => (
  <label className="flex items-center gap-2 cursor-pointer group select-none py-0.5">
    <input type="radio" className="sr-only" checked={checked} onChange={onToggle} />
    <span
      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${checked ? "border-[#8f9785]" : "border-gray-300 group-hover:border-gray-400"
        }`}
    >
      {checked && <span className="w-2 h-2 rounded-full bg-[#8f9785]" />}
    </span>
    <MiniStars value={tier} />
    <span className="text-xs text-gray-700 font-medium whitespace-nowrap">& up</span>
    <span className="text-[11px] text-gray-400 ml-auto flex-shrink-0">({count.toLocaleString()})</span>
  </label>
);

const FilterSection: FC<{
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}> = ({ title, defaultOpen = true, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 py-2.5 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between text-left cursor-pointer"
      >
        <span className="text-xs font-extrabold text-black tracking-tight">{title}</span>
        {open ? (
          <FiChevronUp size={14} className="text-gray-500" />
        ) : (
          <FiChevronDown size={14} className="text-gray-500" />
        )}
      </button>
      {open && <div className="mt-1.5 space-y-1">{children}</div>}
    </div>
  );
};

function ExpandableOptions<T>({
  items,
  initialCount = 5,
  renderItem,
}: {
  items: T[];
  initialCount?: number;
  renderItem: (item: T) => React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  if (items.length === 0) {
    return <p className="text-xs text-gray-400 py-0.5">No options yet.</p>;
  }
  const visible = expanded ? items : items.slice(0, initialCount);
  return (
    <>
      {visible.map(renderItem)}
      {items.length > initialCount && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="text-[#8f9785] text-xs font-bold flex items-center gap-1 pt-1 cursor-pointer hover:text-[#7a8271]"
        >
          {expanded ? "Show less" : "Show more"}
          {expanded ? <FiChevronUp size={12} /> : <FiChevronDown size={12} />}
        </button>
      )}
    </>
  );
}

// ── The sidebar itself ──────────────────────────────────────────────────

type Props = {
  // The course list already scoped by search / anything upstream of these
  // filters -- facet options & counts are computed from this, live.
  baseCourses: any[];
  // The filters actually applied to the grid right now (from the URL).
  filters: CourseFilterState;
  // Fired only when the user hits "Apply Filters" (or "Clear all") -- not
  // on every checkbox click, so the course grid doesn't refetch/reflow
  // mid-selection.
  onChange: (next: CourseFilterState) => void;
  // Optional: called right after Apply/Clear all is actually applied --
  // the mobile drawer uses this to close itself.
  onApplied?: () => void;
};

const CourseFilters: FC<Props> = ({ baseCourses, filters, onChange, onApplied }) => {
  // Checkbox/radio clicks only edit this local draft. Nothing reaches the
  // course grid until "Apply Filters" is clicked, so browsing the sidebar
  // doesn't jerk the grid around on every click.
  const [draft, setDraft] = useState<CourseFilterState>(filters);

  // Keep the draft in sync whenever the *applied* filters change from
  // outside this panel -- e.g. the Courses quick-pills up top, browser
  // back/forward, or a shared link -- so the checkboxes never show a
  // stale, already-applied selection.
  useEffect(() => {
    setDraft(filters);
  }, [filters]);

  const toggleRating = (tier: number) => {
    setDraft((d) => ({ ...d, rating: d.rating === tier ? null : tier }));
  };

  const toggleInList = (key: "durations" | "categories" | "levels" | "price", value: string) => {
    setDraft((d) => {
      const current = d[key];
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      return { ...d, [key]: next };
    });
  };

  const ratingOptions = useMemo(() => {
    const scoped = applyCourseFilters(baseCourses, draft, "rating");
    return RATING_TIERS.map((tier) => ({
      tier,
      count: scoped.filter((c) => Number(c?.ratings) >= tier).length,
    })).filter((o) => o.count > 0);
  }, [baseCourses, draft]);

  const durationOptions = useMemo(() => {
    const scoped = applyCourseFilters(baseCourses, draft, "durations");
    return DURATION_BUCKETS.map((bucket) => ({
      key: bucket.key,
      label: bucket.label,
      count: scoped.filter((c) => bucketKeyFor(getTotalHours(c)) === bucket.key).length,
    })).filter((o) => o.count > 0);
  }, [baseCourses, draft]);

  const categoryOptions = useMemo(() => {
    const scoped = applyCourseFilters(baseCourses, draft, "categories");
    const counts = new Map<string, number>();
    scoped.forEach((c) => {
      const value = (c?.categories || "").trim();
      if (!value) return;
      counts.set(value, (counts.get(value) || 0) + 1);
    });
    return Array.from(counts, ([value, count]) => ({ value, count })).sort(
      (a, b) => b.count - a.count || a.value.localeCompare(b.value)
    );
  }, [baseCourses, draft]);

  const levelOptions = useMemo(() => {
    const scoped = applyCourseFilters(baseCourses, draft, "levels");
    const counts = new Map<string, number>();
    scoped.forEach((c) => {
      const value = (c?.level || "").trim();
      if (!value) return;
      counts.set(value, (counts.get(value) || 0) + 1);
    });
    return Array.from(counts, ([value, count]) => ({ value, count })).sort(
      (a, b) => b.count - a.count || a.value.localeCompare(b.value)
    );
  }, [baseCourses, draft]);

  const priceOptions = useMemo(() => {
    const scoped = applyCourseFilters(baseCourses, draft, "price");
    const free = scoped.filter((c) => Number(c?.price) === 0).length;
    const paid = scoped.filter((c) => Number(c?.price) > 0).length;
    const options: { key: string; label: string; count: number }[] = [];
    if (free > 0) options.push({ key: "free", label: "Free", count: free });
    if (paid > 0) options.push({ key: "paid", label: "Paid", count: paid });
    return options;
  }, [baseCourses, draft]);

  const active = hasActiveCourseFilters(draft);

  const handleClearAll = () => {
    setDraft(defaultCourseFilters);
    onChange(defaultCourseFilters);
    onApplied?.();
  };

  const handleApply = () => {
    onChange(draft);
    onApplied?.();
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="flex-shrink-0 pb-2 border-b border-gray-100">
        <h2 className="text-sm font-black text-black tracking-tight">Filters</h2>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto py-1.5">
        {ratingOptions.length > 0 && (
          <FilterSection title="Ratings" defaultOpen={true}>
            {ratingOptions.map(({ tier, count }) => (
              <RadioRow
                key={tier}
                tier={tier}
                count={count}
                checked={draft.rating === tier}
                onToggle={() => toggleRating(tier)}
              />
            ))}
          </FilterSection>
        )}

        {durationOptions.length > 0 && (
          <FilterSection title="Video Duration" defaultOpen={true}>
            {durationOptions.map(({ key, label, count }) => (
              <CheckboxRow
                key={key}
                label={label}
                count={count}
                checked={draft.durations.includes(key)}
                onToggle={() => toggleInList("durations", key)}
              />
            ))}
          </FilterSection>
        )}

        {categoryOptions.length > 0 && (
          <FilterSection title="Courses" defaultOpen={true}>
            <ExpandableOptions
              items={categoryOptions}
              renderItem={({ value, count }) => (
                <CheckboxRow
                  key={value}
                  label={value}
                  count={count}
                  checked={draft.categories.includes(value)}
                  onToggle={() => toggleInList("categories", value)}
                />
              )}
            />
          </FilterSection>
        )}

        {levelOptions.length > 0 && (
          <FilterSection title="Level" defaultOpen={true}>
            <ExpandableOptions
              items={levelOptions}
              renderItem={({ value, count }) => (
                <CheckboxRow
                  key={value}
                  label={value}
                  count={count}
                  checked={draft.levels.includes(value)}
                  onToggle={() => toggleInList("levels", value)}
                />
              )}
            />
          </FilterSection>
        )}

        {priceOptions.length > 0 && (
          <FilterSection title="Price" defaultOpen={true}>
            {priceOptions.map(({ key, label, count }) => (
              <CheckboxRow
                key={key}
                label={label}
                count={count}
                checked={draft.price.includes(key)}
                onToggle={() => toggleInList("price", key)}
              />
            ))}
          </FilterSection>
        )}
      </div>

      {/* Always pinned to the bottom edge of the panel -- only the filter
          options above scroll; nothing reaches the course grid until
          Apply is clicked. */}
      <div className="flex-shrink-0 pt-2.5 border-t border-gray-100 flex items-center gap-2">
        <button
          type="button"
          onClick={handleClearAll}
          disabled={!active}
          className="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 text-xs font-bold hover:border-gray-300 hover:bg-gray-50 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
        >
          Clear all
        </button>
        <button
          type="button"
          onClick={handleApply}
          className="flex-1 py-2 rounded-xl bg-[#8f9785] hover:bg-[#7a8271] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default CourseFilters;
