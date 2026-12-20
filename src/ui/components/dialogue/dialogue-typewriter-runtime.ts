import { DIALOGUE_TYPEWRITER_DELAY_DATA_ATTRIBUTE } from "../../dialogue-typewriter";

type DialogueTypewriterRuntimeHandle = {
  finish(): boolean;
  destroy(): void;
};

type DialogueTypewriterTimingApi = {
  setTimeout: typeof globalThis.setTimeout;
  clearTimeout: typeof globalThis.clearTimeout;
  matchMedia?: (
    query: string
  ) => {
    matches: boolean;
  };
};

const TYPEWRITER_CHAR_SELECTOR = `.c-dialogue-typewriter__char[${DIALOGUE_TYPEWRITER_DELAY_DATA_ATTRIBUTE}]`;
const TYPEWRITER_HINT_SELECTOR = `.c-dialogue-typewriter-hint[${DIALOGUE_TYPEWRITER_DELAY_DATA_ATTRIBUTE}]`;
const TYPEWRITER_VISIBLE_CLASS_NAME = "is-visible";
const REDUCED_MOTION_MEDIA_QUERY = "(prefers-reduced-motion: reduce)";

function readDelayMs(element: Element): number {
  const rawValue = element.getAttribute(DIALOGUE_TYPEWRITER_DELAY_DATA_ATTRIBUTE);
  const parsed = Number(rawValue);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return 0;
  }

  return parsed;
}

function shouldRevealImmediately(timingApi: DialogueTypewriterTimingApi): boolean {
  return timingApi.matchMedia?.(REDUCED_MOTION_MEDIA_QUERY).matches ?? false;
}

export function syncDialogueTypewriterRuntime(
  root: ParentNode,
  timingApi: DialogueTypewriterTimingApi = globalThis,
  { reducedMotion = "instant" }: { reducedMotion?: "instant" | "typewriter" } = {}
): DialogueTypewriterRuntimeHandle {
  const characters = Array.from(
    root.querySelectorAll<HTMLElement>(TYPEWRITER_CHAR_SELECTOR)
  );
  const hints = Array.from(
    root.querySelectorAll<HTMLElement>(TYPEWRITER_HINT_SELECTOR)
  );
  const nodes = [...characters, ...hints];

  const revealImmediately = reducedMotion === "instant" && shouldRevealImmediately(timingApi);
  const timeoutIds: Array<ReturnType<typeof globalThis.setTimeout>> = [];
  let destroyed = false;

  function destroy() {
    destroyed = true;
    for (const timeoutId of timeoutIds) {
      timingApi.clearTimeout(timeoutId);
    }
    timeoutIds.length = 0;
  }

  for (const node of nodes) {
    node.classList.remove(TYPEWRITER_VISIBLE_CLASS_NAME);

    if (revealImmediately) {
      node.classList.add(TYPEWRITER_VISIBLE_CLASS_NAME);
      continue;
    }

    const delayMs = readDelayMs(node);
    if (delayMs === 0) {
      node.classList.add(TYPEWRITER_VISIBLE_CLASS_NAME);
      continue;
    }

    const timeoutId = timingApi.setTimeout(() => {
      if (!node.isConnected) {
        return;
      }

      node.classList.add(TYPEWRITER_VISIBLE_CLASS_NAME);
    }, delayMs);
    timeoutIds.push(timeoutId);
  }

  return {
    finish() {
      if (destroyed) return false;
      const unrevealed = nodes.filter((node) =>
        node.isConnected && !node.classList.contains(TYPEWRITER_VISIBLE_CLASS_NAME)
      );
      if (unrevealed.length === 0) return false;
      destroy();
      for (const node of unrevealed) {
        node.classList.add(TYPEWRITER_VISIBLE_CLASS_NAME);
      }
      return true;
    },
    destroy,
  };
}
