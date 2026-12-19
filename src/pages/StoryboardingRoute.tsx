import { useAuth } from "@/hooks/useAuth";
import ToolTopBar from "@/components/ToolTopBar";
import { ToolLead } from "@/components/ToolSeo";
import Storyboarding from "./Storyboarding";

export default function StoryboardingRoute() {
  const { loading } = useAuth();

  // The build pre-renders the page itself (heading included); only the browser waits for sign-in state.
  if (loading && typeof window !== "undefined") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <>
      <ToolTopBar />
      <ToolLead path="/storyboarding" />
      <Storyboarding />
    </>
  );
}
