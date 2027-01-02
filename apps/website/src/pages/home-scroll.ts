import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Only the home page loads this file, and only for people who did not ask for less motion. Everything here follows the
// scroll position and ends in the normal layout, so nothing stays hidden. Movement over time belongs in `styles.css`.
// GSAP has its own license, so it stays out of `@brifl/react`.
gsap.registerPlugin(ScrollTrigger);

/** How many seconds the movement takes to catch up with the scroll position. */
const scrub = 0.5;

/** The end of a movement. `clamp` lets it finish also where the page is too short to scroll that far. */
const until = (position: string) => `clamp(${position})`;

/** Moves the parts of the home page with a `data-scroll` attribute into place. Returns a function that stops it. */
export function startScrollEffects(root: HTMLElement) {
  const select = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-scroll="${name}"]`, root);

  const context = gsap.context(() => {
    // Tiles on the first screen already have their own entrance.
    for (const tile of select("tile").filter((item) => item.getBoundingClientRect().top + scrollY > innerHeight)) {
      gsap.from(tile.firstElementChild, {
        y: 90,
        scale: 0.92,
        ease: "power2.out",
        scrollTrigger: { trigger: tile, start: "top bottom", end: until("top 70%"), scrub },
      });
    }

    for (const list of select("names")) {
      gsap.from(list.children, {
        y: 70,
        rotation: (index: number) => (index % 2 ? 9 : -9),
        opacity: 0.1,
        ease: "back.out(1.6)",
        stagger: 0.04,
        scrollTrigger: { trigger: list, start: "top bottom", end: until("center 62%"), scrub },
      });
    }

    for (const pair of select("pair")) {
      gsap.from(pair.children, {
        y: (index: number) => 50 + index * 90,
        ease: "power1.out",
        scrollTrigger: { trigger: pair, start: "top bottom", end: until("top 45%"), scrub },
      });
    }

    // Like cards that are dealt on a table.
    for (const cards of select("cards")) {
      gsap.from(cards.children, {
        y: 160,
        rotation: (index: number) => [-7, 4, 8][index % 3]!,
        scale: 0.9,
        ease: "power2.out",
        stagger: 0.12,
        scrollTrigger: { trigger: cards, start: "top bottom", end: until("top 50%"), scrub },
      });
    }

    // The layers land on top of each other, the lowest one first.
    for (const stack of select("stack")) {
      gsap.from(stack.children, {
        y: -120,
        rotation: (index: number) => (index % 2 ? 5 : -5),
        opacity: 0,
        ease: "power2.out",
        stagger: { each: 0.15, from: "end" },
        scrollTrigger: { trigger: stack, start: "top bottom", end: until("center 55%"), scrub },
      });
    }

    for (const crowd of select("crowd")) {
      gsap.from(crowd.children, {
        x: () => innerWidth * 0.6,
        rotation: 540,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: { trigger: crowd, start: "top bottom", end: until("top 60%"), scrub, invalidateOnRefresh: true },
      });
    }
  }, root);

  // Fonts and open examples change the height of the page, and with it where everything starts.
  let timer: ReturnType<typeof setTimeout>;
  const observer = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => ScrollTrigger.refresh(), 200);
  });
  observer.observe(root);

  return () => {
    clearTimeout(timer);
    observer.disconnect();
    context.revert();
  };
}

/** Tells how far an element has come up the screen, from 0 to 1. Returns a function that stops it. */
export function watchProgress(element: HTMLElement, onProgress: (progress: number) => void) {
  const trigger = ScrollTrigger.create({
    trigger: element,
    start: "top 90%",
    end: until("center 45%"),
    onUpdate: ({ progress }) => onProgress(progress),
    onRefresh: ({ progress }) => onProgress(progress),
  });
  return () => trigger.kill();
}
