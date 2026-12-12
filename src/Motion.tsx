import {useEffect, type ReactNode} from 'react';

const revealSelector = '.reveal, .work-heading-inner, .section-heading, .archive-heading, .archive-gallery-card, .compact-card, .capabilities > div, .client-groups > div, #experience article, .about-content > div:first-child, #contact > .section-inner';
const tiltSelector = '.portrait-scene, .project-image, .archive-preview, .design-cover';
const clamp = (value: number, limit = 1) => Math.max(-limit, Math.min(limit, value));

export function useScrollScene() {
  useEffect(() => {
    const root = document.documentElement;
    const main = document.querySelector('main');
    const interlude = main?.querySelector<HTMLElement>('.cinema-interlude');
    const hero = main?.querySelector<HTMLElement>('.cinema-hero');
    const canvas = document.querySelector<HTMLCanvasElement>('.depth-field');
    if (!main || !canvas || !window.matchMedia) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
    let context: CanvasRenderingContext2D | null | undefined;
    const visible = new Set<HTMLElement>();
    const registered = new Set<HTMLElement>();
    let depthObserver: IntersectionObserver | undefined;
    let revealObserver: IntersectionObserver | undefined;
    let frame = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let x = 0;
    let y = 0;
    let tilt: HTMLElement | null = null;

    function resetTilt() {
      tilt?.removeAttribute('data-tilt-active');
      tilt?.style.removeProperty('--tilt-x');
      tilt?.style.removeProperty('--tilt-y');
      tilt = null;
    }

    function drawField(progress: number) {
      if (!canvas) return;
      if (context === undefined) context = canvas.getContext('2d');
      if (!context) return;
      if (width !== window.innerWidth || height !== window.innerHeight) {
        width = window.innerWidth;
        height = window.innerHeight;
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
      context.clearRect(0, 0, width, height);
      const dark = root.dataset.theme !== 'light';
      const hue = 220 + 20 * progress;
      const centerX = width * (.70 + .15 * Math.cos(progress * Math.PI * 2)) + x * 46;
      const centerY = height * .52 + y * 38;
      const size = Math.min(width * .68, height * .83);
      const gradient = context.createLinearGradient(centerX - size, 0, centerX + size, height);
      gradient.addColorStop(0, `hsla(${hue}, 90%, 60%, 0)`);
      gradient.addColorStop(.62, `hsla(${hue}, 90%, ${dark ? 74 : 41}%, ${dark ? .34 : .27})`);
      gradient.addColorStop(1, `hsla(${hue + 30}, 90%, 66%, 0)`);
      context.strokeStyle = gradient;
      context.lineWidth = 1;

      // Project a curved grid into screen space. Scroll changes the viewing angle.
      const phase = progress * Math.PI * 3;
      const point = (across: number, along: number) => {
        const angle = along * 2.6 + phase;
        const depth = 1 / (1.65 + .48 * Math.cos(angle) + across * .17);
        return [
          centerX + size * (along * 1.85 + across * .32) * depth,
          centerY + size * (Math.sin(angle) * .48 + across * .42) * depth,
        ];
      };

      context.beginPath();
      for (let line = 0; line <= 18; line++) {
        const across = line / 9 - 1;
        for (let sample = 0; sample <= 36; sample++) {
          const [px, py] = point(across, sample / 18 - 1);
          if (sample === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
      }
      for (let line = 0; line <= 22; line++) {
        for (let sample = 0; sample <= 16; sample++) {
          const [px, py] = point(sample / 8 - 1, line / 11 - 1);
          if (sample === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
      }
      context.stroke();

      // Project intersecting orbital planes and a few points at different depths.
      const orbitX = width * .76 + x * 75;
      const orbitY = height * .46 + y * 54;
      const radius = Math.min(width * .33, height * .52);
      context.lineWidth = 1.15;
      for (let ring = 0; ring < 5; ring++) {
        const slant = phase * .6 + x * .55 + ring * .62;
        context.beginPath();
        for (let index = 0; index <= 96; index++) {
          const angle = index * Math.PI / 48;
          const near = 1 / (1.18 + Math.sin(angle) * .30);
          const u = Math.cos(angle) * radius * (1 - ring * .075) * near;
          const v = Math.sin(angle) * radius * .29 * near;
          const px = orbitX + u * Math.cos(slant) - v * Math.sin(slant);
          const py = orbitY + u * Math.sin(slant) + v * Math.cos(slant);
          if (index === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
        context.strokeStyle = `hsla(${hue + ring * 8}, 90%, ${dark ? 75 : 43}%, ${dark ? .42 : .28})`;
        context.stroke();
      }

      for (let index = 0; index < 56; index++) {
        const depth = (index % 7) / 7;
        const px = ((index * 173.37) % width + x * 96 * depth + width) % width;
        const py = ((index * 89.39 - progress * 480 * depth + height * 2 + y * 68 * depth) % height);
        context.fillStyle = `hsla(${hue + 15}, 85%, ${dark ? 78 : 42}%, ${.22 + .42 * depth})`;
        context.fillRect(px, py, 1 + depth * 2, 1 + depth * 2);
      }
    }

    function update() {
      frame = 0;
      const viewport = window.innerHeight;
      const progress = Math.min(1, window.scrollY / Math.max(1, root.scrollHeight - viewport));
      root.style.setProperty('--scroll-progress', String(progress));
      if (reduced.matches || !finePointer.matches) return;

      // Keep the foreground travel bounded on long pages while making it visible in the first scroll.
      const scrollDepth = Math.asinh(window.scrollY / viewport) * 46;
      root.style.setProperty('--background-scroll', `${scrollDepth}px`);
      x += (pointerX - x) * .18;
      y += (pointerY - y) * .18;
      root.style.setProperty('--camera-x', `${x * 24}px`);
      root.style.setProperty('--camera-y', `${y * 18}px`);

      const offsets = [...visible].map(element => {
        const bounds = (element.classList.contains('technical-art') ? element.parentElement! : element).getBoundingClientRect();
        const travel = clamp((viewport * .55 - bounds.top - bounds.height / 2) / viewport);
        const distance = Number(element.dataset.parallax);
        return [element, travel * distance * (window.innerWidth < 700 ? .48 : 1)] as const;
      });
      offsets.forEach(([element, offset]) => element.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`));
      const heroBounds = hero?.getBoundingClientRect();
      const sceneBounds = interlude?.getBoundingClientRect();
      if (heroBounds && heroBounds.bottom > 0) {
        const exit = Math.min(1, Math.max(0, -heroBounds.top / heroBounds.height));
        hero!.style.setProperty('--hero-exit', exit.toFixed(3));
      }
      if (sceneBounds && sceneBounds.bottom > 0 && sceneBounds.top < viewport) {
        const travel = (viewport - sceneBounds.top) / (viewport + sceneBounds.height);
        interlude!.style.setProperty('--scene-travel', travel.toFixed(3));
      }
      drawField(progress);
      if (Math.abs(pointerX - x) + Math.abs(pointerY - y) > .008) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function move(event: PointerEvent) {
      if (reduced.matches || !finePointer.matches || event.pointerType === 'touch') return;
      pointerX = clamp(event.clientX / window.innerWidth * 2 - 1) * .4;
      pointerY = clamp(event.clientY / window.innerHeight * 2 - 1) * .4;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>(tiltSelector) : null;
      if (target !== tilt) {
        resetTilt();
        tilt = target;
        tilt?.setAttribute('data-tilt-active', '');
      }
      if (tilt) {
        const bounds = tilt.getBoundingClientRect();
        const dx = clamp((event.clientX - bounds.left) / bounds.width * 2 - 1);
        const dy = clamp((event.clientY - bounds.top) / bounds.height * 2 - 1);
        tilt.style.setProperty('--tilt-x', `${-dy * 3}deg`);
        tilt.style.setProperty('--tilt-y', `${dx * 3}deg`);
        tilt.style.setProperty('--glint-x', `${50 + dx * 18}%`);
        tilt.style.setProperty('--glint-y', `${50 + dy * 18}%`);
      }
      schedule();
    }

    function leave() {
      pointerX = pointerY = 0;
      resetTilt();
      schedule();
    }

    function register() {
      if (!main || !depthObserver || !revealObserver) return;
      for (const element of registered) {
        if (main.contains(element)) continue;
        depthObserver.unobserve(element);
        revealObserver.unobserve(element);
        registered.delete(element);
        visible.delete(element);
      }
      main.querySelectorAll<HTMLElement>(`[data-parallax], ${revealSelector}`).forEach(element => {
        if (registered.has(element)) return;
        registered.add(element);
        if (element.hasAttribute('data-parallax')) depthObserver!.observe(element);
        if (!element.classList.contains('is-visible') && element.matches(revealSelector)) {
          if (element.getBoundingClientRect().top <= innerHeight) {
            element.classList.add('is-visible');
          } else {
            element.classList.add('depth-reveal');
            revealObserver!.observe(element);
          }
        }
      });
    }

    const mutations = new MutationObserver(register);
    const themeObserver = new MutationObserver(schedule);

    function configure() {
      mutations.disconnect();
      depthObserver?.disconnect();
      revealObserver?.disconnect();
      registered.clear();
      visible.clear();
      resetTilt();
      root.classList.remove('depth-ready');
      pointerX = pointerY = x = y = 0;
      if (finePointer.matches && !reduced.matches && typeof IntersectionObserver === 'function') {
        root.classList.add('depth-ready');
        depthObserver = new IntersectionObserver(entries => {
          for (const entry of entries) {
            const element = entry.target as HTMLElement;
            if (entry.isIntersecting) visible.add(element);
            else visible.delete(element);
          }
          schedule();
        }, {rootMargin: '120px'});
        revealObserver = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-visible');
            revealObserver?.unobserve(entry.target);
          }
        }, {rootMargin: '0px 0px 6% 0px'});
        register();
        mutations.observe(main!, {childList: true, subtree: true});
      } else {
        if (context) {
          canvas!.width = canvas!.height = 1;
          width = height = 0;
        }
        main!.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
      }
      schedule();
    }

    window.addEventListener('scroll', schedule, {passive: true});
    window.addEventListener('resize', schedule);
    main.addEventListener('pointermove', move, {passive: true});
    main.addEventListener('pointerleave', leave);
    reduced.addEventListener?.('change', configure);
    finePointer.addEventListener?.('change', configure);
    themeObserver.observe(root, {attributes: true, attributeFilter: ['data-theme']});
    configure();

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      main.removeEventListener('pointermove', move);
      main.removeEventListener('pointerleave', leave);
      reduced.removeEventListener?.('change', configure);
      finePointer.removeEventListener?.('change', configure);
      mutations.disconnect();
      themeObserver.disconnect();
      depthObserver?.disconnect();
      revealObserver?.disconnect();
      cancelAnimationFrame(frame);
      resetTilt();
      root.classList.remove('depth-ready');
    };
  }, []);
}

export function Reveal({children, className = ''}: {children: ReactNode; className?: string}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
