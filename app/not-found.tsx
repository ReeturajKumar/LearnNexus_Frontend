import { redirect } from "next/navigation";

// Next.js renders this for any URL that doesn't match a route (an actual
// 404, or a dynamic route -- e.g. /course/:id, /course-access/:id -- whose
// id resolves to nothing). Straight to the homepage instead of showing a
// dead-end 404 page.
export default function NotFound() {
  redirect("/");
}
