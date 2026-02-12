/**
 * Smooth scrolls to the element matching the given CSS selector.
 */
export function scrollToElement(selector: string): void {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
}
