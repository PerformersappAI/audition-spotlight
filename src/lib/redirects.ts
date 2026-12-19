// Old addresses that now live somewhere else. The build writes a small static
// page for each one that forwards straight to the destination (the host cannot
// send a server redirect), marks it noindex, points its canonical at the
// destination and leaves it out of the sitemap. Keep this list free of imports:
// the prerender script reads it too. src/App.tsx holds the matching <Navigate>
// routes for in-app navigation.
export const redirects: { from: string; to: string }[] = [
  { from: "/pricing", to: "/membership" },
  { from: "/storyboarding/pricing", to: "/membership" },
  { from: "/consulting", to: "/" },
  { from: "/welcome", to: "/" },
  { from: "/training", to: "/" },
  { from: "/training/certifications", to: "/" },
  { from: "/training/my-learning", to: "/" },
  { from: "/academy/education-modules", to: "/academy/education" },
  { from: "/movie-in-a-box/save-the-cat", to: "/movie-in-a-box/save-the-cat/structure" },
  { from: "/movie-in-a-box/three-act", to: "/movie-in-a-box/three-act/structure" },
  { from: "/movie-in-a-box/heros-journey", to: "/movie-in-a-box/heros-journey/structure" },
  { from: "/movie-in-a-box/story-circle", to: "/movie-in-a-box/story-circle/structure" },
];
