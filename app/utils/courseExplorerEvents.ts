// The "Explore Courses" trigger lives in the global FloatingSidebar, but
// the slider it opens belongs to the courses page. Rather than lifting
// that state into the store for one button, the two talk over a window
// event -- the sidebar fires it, the courses page listens while mounted.
export const COURSE_EXPLORER_OPEN_EVENT = "learnnexus:open-course-explorer";

export const openCourseExplorer = () => {
  window.dispatchEvent(new Event(COURSE_EXPLORER_OPEN_EVENT));
};

// Fired once the introductory peek at the slider has closed itself, to
// point the visitor at the button that reopens it.
export const COURSE_EXPLORER_HINT_EVENT = "learnnexus:hint-course-explorer";

export const hintCourseExplorer = () => {
  window.dispatchEvent(new Event(COURSE_EXPLORER_HINT_EVENT));
};

// How long the slider stays open on arrival before closing itself.
export const COURSE_EXPLORER_PEEK_MS = 3000;
// Grace period after the page paints, so the slider glides in rather than
// appearing to have always been there.
export const COURSE_EXPLORER_PEEK_DELAY_MS = 600;
// How long the "click here" pointer lingers before fading out.
export const COURSE_EXPLORER_HINT_MS = 6000;

// The tour is a one-time introduction, not something to sit through on
// every visit, so the fact that it has run is remembered per browser.
const COURSE_EXPLORER_TOUR_KEY = "learnnexus:course-explorer-tour-seen";

// Storage can throw outright (private mode, blocked site data), and a
// missing flag should mean "not seen yet" rather than breaking the page --
// so treat any failure as already-seen and simply skip the tour.
export const hasSeenCourseExplorerTour = () => {
  try {
    return localStorage.getItem(COURSE_EXPLORER_TOUR_KEY) === "1";
  } catch {
    return true;
  }
};

export const markCourseExplorerTourSeen = () => {
  try {
    localStorage.setItem(COURSE_EXPLORER_TOUR_KEY, "1");
  } catch {
    // Nothing to do -- worst case the tour runs again next visit.
  }
};
