const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-><*#';
const activeAnimations = new WeakMap<HTMLElement, number>();

export function scrambleElement(
  el: HTMLElement,
  targetText?: string,
  durationMs = 380,
): void {
  const original = targetText ?? el.dataset.scrambleOriginal ?? el.textContent ?? '';
  el.dataset.scrambleOriginal = original;

  const existingRaf = activeAnimations.get(el);
  if (existingRaf !== undefined) {
    cancelAnimationFrame(existingRaf);
  }

  const start = performance.now();
  const len = original.length;

  const tick = (now: number) => {
    const progress = Math.min((now - start) / durationMs, 1);
    const revealedCount = Math.floor(progress * len);
    let output = '';

    for (let i = 0; i < len; i++) {
      const ch = original[i];
      if (ch === ' ' || ch === '\n') {
        output += ch;
      } else if (i < revealedCount || progress >= 1) {
        output += ch;
      } else {
        output += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
    }

    el.textContent = output;

    if (progress < 1) {
      const raf = requestAnimationFrame(tick);
      activeAnimations.set(el, raf);
    } else {
      el.textContent = original;
      activeAnimations.delete(el);
    }
  };

  const raf = requestAnimationFrame(tick);
  activeAnimations.set(el, raf);
}

export function bindScrambleTriggers(root: ParentNode = document): void {
  const nodes = root.querySelectorAll<HTMLElement>('[data-scramble-text]');
  nodes.forEach((node) => {
    if (node.dataset.scrambleBound === 'true') return;
    node.dataset.scrambleBound = 'true';
    node.dataset.scrambleOriginal = node.textContent?.trim() ?? '';

    const triggerTarget = node.closest('a, button') ?? node;
    triggerTarget.addEventListener('mouseenter', () => {
      scrambleElement(node, node.dataset.scrambleOriginal);
    });
  });
}
