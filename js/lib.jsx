/* global React */
/* ============================================================
   SellThinker — shared lib (hooks, utilities, motion helpers)
   Loaded BEFORE components.jsx and any page script.
   ============================================================ */

const { useState, useEffect, useRef, useCallback, useMemo } = React;

/* --- IntersectionObserver-driven reveal --- */
function useInViewClass(opts = {}) {
  const { threshold = 0.2, once = true, rootMargin = "0px 0px -10% 0px" } = opts;
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("in-view");
      return;
    }
    let triggered = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            triggered = true;
            el.classList.add("in-view");
            if (once) io.unobserve(el);
          } else if (!once) {
            el.classList.remove("in-view");
          }
        });
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    // Failsafe: if IO didn't fire within 400ms but the element IS in viewport,
    // force-reveal. Handles cases where layout shifts after mount.
    const failsafe = setTimeout(() => {
      if (!triggered && el.isConnected) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        if (r.top < vh && r.bottom > 0) {
          el.classList.add("in-view");
          if (once) io.unobserve(el);
        }
      }
    }, 400);
    return () => { clearTimeout(failsafe); io.disconnect(); };
  }, [threshold, once, rootMargin]);
  return ref;
}

/* Reveal wrapper: <Reveal as="div" delay={2}>...</Reveal> */
function Reveal({ as: Tag = "div", delay, className = "", children, ...rest }) {
  const ref = useInViewClass();
  const dataDelay = delay ? { "data-delay": delay } : {};
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...dataDelay} {...rest}>
      {children}
    </Tag>
  );
}

/* --- Scroll-state helpers --- */
function useScrolled(threshold = 80) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [threshold]);
  return scrolled;
}

function useScrollPast(threshold = 0.45) {
  // Returns true once user has scrolled past `threshold` (0–1) of doc height.
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => {
      const max = (document.documentElement.scrollHeight - window.innerHeight) || 1;
      setPast(window.scrollY / max > threshold);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [threshold]);
  return past;
}

/* --- Count-up on enter (spring-feeling easing) --- */
function useCountUp(target, { duration = 1200, decimals = 0, suffix = "", prefix = "" } = {}) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - t, 3);
            setVal(target * eased);
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          io.unobserve(ref.current);
        }
      });
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [target, duration]);
  const formatted = prefix + val.toFixed(decimals) + suffix;
  return [formatted, ref];
}

/* --- Reduced motion check --- */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

/* --- Local tweaks state (no parent post-back here; tweaks-panel handles persistence) --- */

Object.assign(window, {
  useInViewClass, Reveal, useScrolled, useScrollPast, useCountUp, usePrefersReducedMotion,
});
