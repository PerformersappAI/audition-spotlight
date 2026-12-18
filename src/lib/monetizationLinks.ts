import { monetizationSub } from "../data/monetizationSub";

const cardPageByName = new Map<string, string>();

for (const [pageKey, page] of Object.entries(monetizationSub)) {
  for (const card of page.cards) {
    if (!cardPageByName.has(card.name)) {
      cardPageByName.set(card.name, pageKey);
    }
  }
}

export function getMonetizationCardPath(
  name: string,
  currentPageKey: string,
): string | undefined {
  const pageKey = cardPageByName.get(name);

  if (!pageKey || pageKey === currentPageKey) {
    return undefined;
  }

  return `/academy/${pageKey}`;
}
