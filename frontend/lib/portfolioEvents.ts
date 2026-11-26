export const PORTFOLIO_EVENTS = {
  openChat: "open-portfolio-chat",
  openCaseStudy: "open-project-case-study",
  openCommandPalette: "open-command-palette",
} as const;

export interface OpenChatDetail {
  prompt?: string;
}

export interface OpenCaseStudyDetail {
  slug: string;
}

export function openPortfolioChat(prompt?: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<OpenChatDetail>(PORTFOLIO_EVENTS.openChat, {
      detail: prompt ? { prompt } : undefined,
    })
  );
}

export function openProjectCaseStudy(slug: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<OpenCaseStudyDetail>(PORTFOLIO_EVENTS.openCaseStudy, {
      detail: { slug },
    })
  );
}

export function openCommandPalette(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(PORTFOLIO_EVENTS.openCommandPalette));
}
