type ToolAccessInput = {
  isSignedIn: boolean;
  subscriptionStatus?: string | null;
  isAdmin?: boolean;
};

export function canAccessTools({
  isSignedIn,
  subscriptionStatus,
  isAdmin = false,
}: ToolAccessInput): boolean {
  return isAdmin || (isSignedIn && subscriptionStatus === "active");
}
