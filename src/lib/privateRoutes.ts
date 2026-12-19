// Account-only and admin addresses. They are pre-rendered as an empty, noindex
// shell (so crawlers never receive the homepage's HTML for them) and are left
// out of the sitemap. Keep this list free of imports: the prerender route list
// reads it too.
export const privatePages: { path: string; label: string }[] = [
  { path: "/auth", label: "Sign In or Sign Up" },
  { path: "/admin-login", label: "Admin Sign In" },
  { path: "/admin", label: "Admin Dashboard" },
  { path: "/admin/users", label: "Admin: Users" },
  { path: "/admin/members", label: "Admin: Members" },
  { path: "/admin/auditions", label: "Admin: Auditions" },
  { path: "/admin/projects", label: "Admin: Projects" },
  { path: "/admin/festivals", label: "Admin: Festivals" },
  { path: "/admin/applications", label: "Admin: Applications" },
  { path: "/admin/credits", label: "Admin: Credits" },
  { path: "/admin/credit-usage", label: "Admin: Credit Usage" },
  { path: "/admin/courses", label: "Admin: Courses" },
  { path: "/admin/quizzes", label: "Admin: Quizzes" },
  { path: "/admin/quiz-analytics", label: "Admin: Quiz Analytics" },
  { path: "/admin/homepage", label: "Admin: Homepage Settings" },
  { path: "/admin/blog", label: "Admin: Blog" },
  { path: "/dashboard", label: "Your Dashboard" },
  { path: "/actor-dashboard", label: "Actor Dashboard" },
  { path: "/actor/profile", label: "Actor Profile" },
  { path: "/filmmaker", label: "Filmmaker Dashboard" },
  { path: "/applications", label: "Your Applications" },
  { path: "/create-audition", label: "Create an Audition" },
  { path: "/create-festival", label: "Create a Festival" },
  { path: "/create-project", label: "Create a Project" },
  { path: "/upload-auditions", label: "Upload Auditions" },
  { path: "/auditions", label: "Auditions Workspace" },
  { path: "/calendar", label: "Production Calendar" },
  { path: "/crew", label: "Crew Hub" },
  { path: "/contract-filler", label: "Contract Filler" },
  { path: "/pitch-deck/preview", label: "Pitch Deck Preview" },
  { path: "/submit", label: "Project Intake" },
  { path: "/video-evaluation", label: "Video Evaluation" },
  { path: "/refill", label: "Refill Credits" },
];

export const privatePagePaths = privatePages.map((p) => p.path);

/** The private page for an address, or null. Any address under /admin/ counts. */
export function privatePageFor(pathname: string): { path: string; label: string } | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  const exact = privatePages.find((p) => p.path === path);
  if (exact) return exact;
  if (path.startsWith("/admin/")) return { path, label: "Admin" };
  return null;
}
