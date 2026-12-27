import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Modal, Button } from "react-bootstrap";

const VB_W = 200;
const VB_H = 310;
const ASPECT = VB_W / VB_H;
const HOOK_TOP = 4;
const REST = -70;
const PERSPECTIVE = 1100;
const GAP = 0.035;
const MAX_H = 400;
const MIN_WIDE_H = 200;
const CAROUSEL_H = 340;
const DEFAULT_LABELS = {
  front: "Front",
  back: "Back",
  close: "Close",
  show: "Show",
};

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lambert = (deg) => {
  const r = (deg * Math.PI) / 180;
  return 0.66 + 0.34 * Math.max(0, Math.sin(r) * 0.42 + Math.cos(r) * 0.91);
};
const footprint = (h, angle, sideW = 0.4) => {
  const e = clamp(1 - angle / REST, 0, 1);
  const ease = e * e * (3 - 2 * e);
  return h * ASPECT * (sideW + (0.94 - sideW) * ease);
};
const maskStyle = (src) => {
  const m = `url("${src}") top center / contain no-repeat`;
  return { WebkitMask: m, mask: m };
};

function emptySim() {
  return {
    x: [],
    vx: [],
    tx: [],
    turn: [],
    vturn: [],
    tturn: [],
    swing: [],
    vswing: [],
    tag: [],
    vtag: [],
    drag: -1,
    grab: 0,
    free: 0,
    last: 0,
    raf: 0,
  };
}

export default function Wardrobe({
  items = [],
  eyebrow,
  heading,
  caption,
  action,
  autoplay = false,
  interval = 2600,
  labels = DEFAULT_LABELS,
  onOpenChange,
  className = "",
}) {
  const uid = useRef(`rr-${Math.random().toString(36).slice(2, 8)}`).current;
  const count = items.length;

  const stageRef = useRef(null);
  const slots = useRef([]);
  const swings = useRef([]);
  const turns = useRef([]);
  const sides = useRef([]);
  const drapes = useRef([]);
  const shades = useRef([]);
  const shadows = useRef([]);
  const tags = useRef([]);
  const sim = useRef(emptySim());
  const pendingOpen = useRef(-1);
  const pointer = useRef({
    id: -1,
    index: -1,
    x: 0,
    y: 0,
    moved: false,
    kind: "",
    swipe: 0,
    lastX: 0,
    lastT: 0,
    v: 0,
  });

  const [size, setSize] = useState({ width: 0, h: 300, carousel: false });
  const [active, setActive] = useState(null);
  const [focusIndex, setFocusIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const [reduced, setReduced] = useState(false);
  const [playing, setPlaying] = useState(autoplay);
  const lastOpen = useRef(0);

  const sideWidths = useMemo(
    () => items.map((it) => (it.sideImage ? 0.3 : 0.4)),
    [items],
  );
  const live = useRef({});
  live.current = {
    ...live.current,
    active,
    size,
    reduced,
    count,
    openIndex,
    sideWidths,
    carouselIndex: live.current.carouselIndex || 0,
  };

  const carouselIndex = size.carousel
    ? (active ?? live.current.carouselIndex)
    : null;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => setPlaying(autoplay), [autoplay]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = (width) => {
      const sw = live.current.sideWidths;
      const sideW = sw.reduce((a, b) => a + b, 0) / Math.max(1, sw.length);
      const restK = footprint(1, REST, sideW) + GAP;
      const activeK = footprint(1, 0, sideW) + GAP;
      const fit = (width - 24) / (count * restK + (activeK - restK));
      const carousel = fit < MIN_WIDE_H;
      const h = carousel
        ? Math.min(CAROUSEL_H, Math.max(220, width * 0.86))
        : Math.min(MAX_H, fit);
      setSize((o) =>
        Math.abs(o.width - width) < 0.5 &&
        o.carousel === carousel &&
        Math.abs(o.h - h) < 0.5
          ? o
          : { width, h: Math.round(h), carousel },
      );
    };
    measure(stage.clientWidth);
    const ro = new ResizeObserver(
      (e) => e[0] && measure(e[0].contentRect.width),
    );
    ro.observe(stage);
    return () => ro.disconnect();
  }, [count]);

  const targets = useCallback(
    (h, width, carousel, front) => {
      const feet = items.map(
        (_, i) => footprint(h, i === front ? 0 : REST, sideWidths[i]) + h * GAP,
      );
      if (carousel) {
        const c = front ?? 0;
        const xs = feet.map(() => 0);
        xs[c] = width / 2;
        for (let i = c + 1; i < feet.length; i++)
          xs[i] = xs[i - 1] + (feet[i - 1] + feet[i]) / 2;
        for (let i = c - 1; i >= 0; i--)
          xs[i] = xs[i + 1] - (feet[i + 1] + feet[i]) / 2;
        return xs;
      }
      const total = feet.reduce((a, f) => a + f, 0);
      let cursor = (width - total) / 2;
      return feet.map((f) => {
        const x = cursor + f / 2;
        cursor += f;
        return x;
      });
    },
    [items, sideWidths],
  );

  const paint = useCallback((i) => {
    const s = sim.current;
    const { h } = live.current.size;
    const w = h * ASPECT;
    const slot = slots.current[i];
    if (!slot) return;
    const angle = s.turn[i] ?? REST;
    slot.style.transform = `translate3d(${((s.x[i] ?? 0) - w / 2).toFixed(2)}px,0,0)`;
    const sw = swings.current[i];
    if (sw) sw.style.transform = `rotate(${(s.swing[i] ?? 0).toFixed(3)}deg)`;
    const e = clamp(1 - angle / REST, 0, 1);
    const tu = turns.current[i];
    const sd = sides.current[i];
    if (tu) {
      tu.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${angle.toFixed(2)}deg)`;
      tu.style.opacity = sd ? clamp((e - 0.44) / 0.12, 0, 1).toFixed(3) : "1";
    }
    if (sd) {
      sd.style.opacity = clamp((0.56 - e) / 0.12, 0, 1).toFixed(3);
      sd.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${(Math.min(1, e * 2) * -84).toFixed(2)}deg)`;
    }
    const dr = drapes.current[i];
    if (dr)
      dr.style.setProperty(
        "--drape",
        `${clamp(-(s.vswing[i] ?? 0) * 0.018, -5, 5).toFixed(3)}deg`,
      );
    const sh = shades.current[i];
    if (sh) sh.style.setProperty("--shade", (1 - lambert(angle)).toFixed(3));
    const shadow = shadows.current[i];
    if (shadow)
      shadow.style.transform = `translate3d(${(w * 0.05).toFixed(1)}px, ${(h * 0.035).toFixed(1)}px, 0) scaleX(${Math.max(0.12, Math.abs(Math.cos((angle * Math.PI) / 180))).toFixed(3)})`;
    const tag = tags.current[i];
    if (tag)
      tag.style.transform = `rotate(${(-12 + (s.tag[i] ?? 0)).toFixed(2)}deg)`;
  }, []);

  const step = useCallback(
    (now) => {
      const s = sim.current;
      const n = live.current.count;
      const dt = s.last ? Math.min(0.034, (now - s.last) / 1000) : 1 / 60;
      s.last = now;
      const { h, width, carousel } = live.current.size;
      const sw = live.current.sideWidths;
      let busy = false;
      const sub = 2;
      const sdt = dt / sub;
      for (let k = 0; k < sub; k++) {
        for (let i = 0; i < n; i++) {
          const before = s.vx[i] ?? 0;
          if (i !== s.drag) {
            const restoring = now > s.free;
            const stiff = restoring ? 130 : 0;
            const damp = restoring ? 2 * Math.sqrt(130) * 0.86 : 3.2;
            s.vx[i] =
              before +
              (-stiff * ((s.x[i] ?? 0) - (s.tx[i] ?? 0)) - damp * before) * sdt;
            s.x[i] = (s.x[i] ?? 0) + s.vx[i] * sdt;
          }
          const accel = ((s.vx[i] ?? 0) - before) / sdt;
          const ta =
            -150 * ((s.turn[i] ?? 0) - (s.tturn[i] ?? 0)) -
            2 * Math.sqrt(150) * 0.78 * (s.vturn[i] ?? 0);
          s.vturn[i] = (s.vturn[i] ?? 0) + ta * sdt;
          s.turn[i] = (s.turn[i] ?? 0) + s.vturn[i] * sdt;
          const sa =
            -24 * (s.swing[i] ?? 0) -
            2.1 * (s.vswing[i] ?? 0) -
            clamp(accel, -6000, 6000) * 0.0045;
          s.vswing[i] = (s.vswing[i] ?? 0) + sa * sdt;
          s.swing[i] = clamp((s.swing[i] ?? 0) + s.vswing[i] * sdt, -12, 12);
          const tagA =
            -46 * ((s.tag[i] ?? 0) - s.swing[i] * 0.6) -
            3.4 * (s.vtag[i] ?? 0) -
            s.vswing[i] * 0.9;
          s.vtag[i] = (s.vtag[i] ?? 0) + tagA * sdt;
          s.tag[i] = clamp((s.tag[i] ?? 0) + s.vtag[i] * sdt, -30, 30);
        }
        for (let pass = 0; pass < 2; pass++) {
          for (let i = 0; i < n - 1; i++) {
            const a = s.x[i] ?? 0;
            const b = s.x[i + 1] ?? 0;
            const minGap =
              (footprint(h, s.turn[i] ?? REST, sw[i]) +
                footprint(h, s.turn[i + 1] ?? REST, sw[i + 1])) /
                2 +
              h * 0.012;
            const overlap = minGap - (b - a);
            if (overlap <= 0) continue;
            if (i === s.drag) s.x[i + 1] = b + overlap;
            else if (i + 1 === s.drag) s.x[i] = a - overlap;
            else {
              s.x[i] = a - overlap / 2;
              s.x[i + 1] = b + overlap / 2;
            }
            const va = s.vx[i] ?? 0;
            const vb = s.vx[i + 1] ?? 0;
            if (va > vb) {
              const shared = (va + vb) / 2;
              if (i !== s.drag) s.vx[i] = shared;
              if (i + 1 !== s.drag) s.vx[i + 1] = shared;
            }
          }
        }
        if (!carousel && n > 0) {
          const edge = h * 0.06;
          const first = edge + footprint(h, s.turn[0] ?? REST, sw[0]) / 2;
          const last =
            width - edge - footprint(h, s.turn[n - 1] ?? REST, sw[n - 1]) / 2;
          if ((s.x[0] ?? 0) < first) {
            s.x[0] = first;
            s.vx[0] = Math.abs(s.vx[0] ?? 0) * 0.3;
          }
          if ((s.x[n - 1] ?? 0) > last) {
            s.x[n - 1] = last;
            s.vx[n - 1] = -Math.abs(s.vx[n - 1] ?? 0) * 0.3;
          }
        }
      }
      for (let i = 0; i < n; i++) {
        paint(i);
        if (
          Math.abs(s.vx[i] ?? 0) > 0.4 ||
          (now > s.free && Math.abs((s.x[i] ?? 0) - (s.tx[i] ?? 0)) > 0.25) ||
          Math.abs((s.turn[i] ?? 0) - (s.tturn[i] ?? 0)) > 0.05 ||
          Math.abs(s.vturn[i] ?? 0) > 0.05 ||
          Math.abs(s.swing[i] ?? 0) > 0.02 ||
          Math.abs(s.vswing[i] ?? 0) > 0.05 ||
          Math.abs(s.tag[i] ?? 0) > 0.05 ||
          Math.abs(s.vtag[i] ?? 0) > 0.08
        )
          busy = true;
      }
      if (s.drag >= 0 || now < s.free) busy = true;
      if (busy) s.raf = requestAnimationFrame(step);
      else {
        s.raf = 0;
        s.last = 0;
        for (let i = 0; i < n; i++) {
          if (now > s.free) s.x[i] = s.tx[i] ?? 0;
          s.swing[i] = 0;
          s.vswing[i] = 0;
          s.tag[i] = 0;
          s.vtag[i] = 0;
          paint(i);
        }
      }
    },
    [paint],
  );

  const kick = useCallback(() => {
    const s = sim.current;
    if (live.current.reduced) {
      for (let i = 0; i < live.current.count; i++) {
        s.x[i] = s.tx[i] ?? 0;
        s.turn[i] = s.tturn[i] ?? REST;
        s.vx[i] = 0;
        s.vturn[i] = 0;
        s.swing[i] = 0;
        s.vswing[i] = 0;
        paint(i);
      }
      return;
    }
    if (!s.raf) {
      s.last = 0;
      s.raf = requestAnimationFrame(step);
    }
  }, [paint, step]);

  const impulse = useCallback(
    (i, amount) => {
      if (live.current.reduced || i < 0 || i >= live.current.count) return;
      sim.current.vswing[i] = (sim.current.vswing[i] ?? 0) + amount;
      kick();
    },
    [kick],
  );

  useLayoutEffect(() => {
    if (!size.width || !count) return;
    const s = sim.current;
    const front = size.carousel
      ? (active ?? live.current.carouselIndex)
      : active;
    const xs = targets(size.h, size.width, size.carousel, front);
    const fresh = s.x.length !== count;
    for (let i = 0; i < count; i++) {
      s.tx[i] = (xs[i] ?? 0) + (size.carousel ? pointer.current.swipe : 0);
      s.tturn[i] = i === front ? 0 : REST;
      if (fresh || reduced) {
        s.x[i] = s.tx[i];
        s.vx[i] = 0;
        s.turn[i] = s.tturn[i];
        s.vturn[i] = 0;
        s.swing[i] = 0;
        s.vswing[i] = 0;
        s.tag[i] = 0;
        s.vtag[i] = 0;
      }
    }
    if (fresh) {
      s.x.length = count;
      for (let i = 0; i < count; i++) paint(i);
    }
    kick();
  }, [size, active, count, reduced, targets, paint, kick]);

  const brushed = useRef(false);
  useEffect(() => {
    if (!size.width || !count || brushed.current || reduced) return;
    brushed.current = true;
    const timers = items.map((_, i) =>
      window.setTimeout(() => impulse(i, 46 - i * 2.5), 120 + i * 55),
    );
    return () => timers.forEach(clearTimeout);
  }, [size.width, count, reduced, items, impulse]);

  useEffect(
    () => () => {
      cancelAnimationFrame(sim.current.raf);
      sim.current.raf = 0;
    },
    [],
  );

  const choose = useCallback(
    (index) => {
      const old = live.current.active;
      if (old === index) return;
      if (index !== null) {
        impulse(index - 1, -30);
        impulse(index + 1, 30);
        live.current.carouselIndex = index;
      }
      if (old !== null && old !== index) {
        impulse(old - 1, 14);
        impulse(old + 1, -14);
      }
      live.current.active = index;
      setActive(index);
    },
    [impulse],
  );

  const stop = useCallback(() => setPlaying(false), []);

  useEffect(() => {
    if (!playing || reduced || openIndex !== null || !count || !size.width)
      return;
    const t = window.setTimeout(
      () => choose(active === null ? 0 : (active + 1) % count),
      active === null ? 1100 : interval,
    );
    return () => clearTimeout(t);
  }, [
    playing,
    reduced,
    openIndex,
    count,
    interval,
    size.width,
    choose,
    active,
  ]);

  const open = useCallback(
    (i) => {
      stop();
      setActive(i);
      lastOpen.current = i;
      setOpenIndex(i);
      onOpenChange?.(i);
    },
    [onOpenChange, stop],
  );

  const close = useCallback(() => {
    setOpenIndex(null);
    onOpenChange?.(null);
    impulse(lastOpen.current, (lastOpen.current % 2 ? 1 : -1) * 44);
  }, [onOpenChange, impulse]);

  function nearest(cx, cy) {
    const stage = stageRef.current;
    if (!stage) return null;
    const box = stage.getBoundingClientRect();
    const x = cx - box.left;
    const y = cy - box.top;
    const { h } = live.current.size;
    if (y < 0 || y > h + 46) return null;
    const s = sim.current;
    let best = null;
    let dist = Infinity;
    for (let i = 0; i < live.current.count; i++) {
      const half =
        footprint(h, s.turn[i] ?? REST, live.current.sideWidths[i]) / 2 + 4;
      const d = Math.abs(x - (s.x[i] ?? 0));
      if (d < half && d < dist) {
        best = i;
        dist = d;
      }
    }
    return best;
  }

  const onPointerMove = (e) => {
    const p = pointer.current;
    const s = sim.current;
    const stage = stageRef.current;
    if (p.id === e.pointerId && stage) {
      const dx = e.clientX - p.x;
      const now = performance.now();
      if (
        !p.moved &&
        Math.abs(dx) > 6 &&
        Math.abs(dx) > Math.abs(e.clientY - p.y)
      ) {
        p.moved = true;
        stop();
        stage.setPointerCapture(e.pointerId);
        if (!live.current.size.carousel && p.index >= 0) {
          s.drag = p.index;
          s.grab =
            e.clientX -
            stage.getBoundingClientRect().left -
            (s.x[p.index] ?? 0);
        }
      }
      if (p.moved) {
        const v = (e.clientX - p.lastX) / Math.max(1, now - p.lastT);
        p.v = p.v * 0.6 + v * 0.4;
        p.lastX = e.clientX;
        p.lastT = now;
        if (s.drag >= 0) {
          s.vx[s.drag] = p.v * 1000;
          s.x[s.drag] = e.clientX - stage.getBoundingClientRect().left - s.grab;
          s.free = now + 900;
          kick();
        } else if (live.current.size.carousel) {
          p.swipe = dx;
          const xs = targets(
            live.current.size.h,
            live.current.size.width,
            true,
            live.current.active ?? live.current.carouselIndex,
          );
          for (let i = 0; i < live.current.count; i++)
            s.tx[i] = (xs[i] ?? 0) + dx;
          kick();
        }
      }
      return;
    }
    if (
      e.pointerType !== "mouse" ||
      live.current.size.carousel ||
      live.current.openIndex !== null
    )
      return;
    const hit = nearest(e.clientX, e.clientY);
    const cur = live.current.active;
    if (cur !== null && hit !== cur) {
      const box = stage?.getBoundingClientRect();
      const keep = box
        ? Math.abs(e.clientX - box.left - (s.x[cur] ?? 0)) <
          footprint(live.current.size.h, 0) / 2 + 14
        : false;
      if (
        keep &&
        (hit === null ||
          Math.abs(e.clientY - (box?.top ?? 0)) < live.current.size.h + 40)
      )
        return;
    }
    if (hit !== null) {
      stop();
      choose(hit);
    }
  };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    const hit = nearest(e.clientX, e.clientY);
    pendingOpen.current = -1;
    pointer.current = {
      id: e.pointerId,
      index: hit ?? -1,
      x: e.clientX,
      y: e.clientY,
      moved: false,
      kind: e.pointerType,
      swipe: 0,
      lastX: e.clientX,
      lastT: performance.now(),
      v: 0,
    };
  };

  const finishPointer = (e, cancelled) => {
    const p = pointer.current;
    if (p.id !== e.pointerId) return;
    const s = sim.current;
    const stage = stageRef.current;
    if (stage?.hasPointerCapture(e.pointerId))
      stage.releasePointerCapture(e.pointerId);
    pointer.current = { ...p, id: -1 };
    if (s.drag >= 0) {
      s.drag = -1;
      s.free = performance.now() + 700;
      kick();
      return;
    }
    if (p.moved && live.current.size.carousel) {
      const dx = e.clientX - p.x;
      const cur = live.current.active ?? live.current.carouselIndex;
      const stepBy =
        Math.abs(dx) > 40 || Math.abs(p.v) > 0.45 ? (dx < 0 ? 1 : -1) : 0;
      pointer.current.swipe = 0;
      const next = clamp(cur + stepBy, 0, live.current.count - 1);
      if (next === cur) setSize((o) => ({ ...o })); 
      choose(next);
      for (let i = 0; i < live.current.count; i++)
        impulse(i, clamp(-p.v * 22, -30, 30));
      return;
    }
    if (cancelled || p.moved || p.index < 0) return;
    stop();
    if (p.kind !== "mouse" && live.current.active !== p.index) choose(p.index);
    else pendingOpen.current = p.index;
  };

  const onKeyDown = (e) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    stop();
    const from = active ?? focusIndex;
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? count - 1
          : clamp(from + (e.key === "ArrowRight" ? 1 : -1), 0, count - 1);
    setFocusIndex(next);
    choose(next);
    slots.current[next]?.focus({ preventScroll: true });
  };

  const current = active === null ? null : items[active];
  const h = size.h;
  const boxW = h * ASPECT;
  const railY = Math.round(h * 0.07) + 10;
  const railR = Math.max(3, Math.round((4.6 / VB_H) * h * 10) / 10);
  const detailItem = items[openIndex ?? lastOpen.current];

  return (
    <section
      className={`rr ${className}`}
      data-mode={size.carousel ? "carousel" : "rail"}
      aria-roledescription="clothing rail"
    >
      <div className="rr-bg" aria-hidden="true" />

      {(eyebrow || heading) && (
  <header className="rr-header px-3 px-md-4 mb-3">
    {eyebrow && (
      <p
        className="rr-eyebrow text-center text-uppercase text-secondary mb-2"
        style={{ fontSize: "0.65rem", letterSpacing: "0.2em" }}
      >
        {eyebrow}
      </p>
    )}
    {heading && (
      <div className="d-flex align-items-center gap-3">
        <span className="flex-grow-1 border-top" />
        <h2
          className="rr-heading m-0 text-uppercase fw-normal text-center"
          style={{ fontSize: "1.15rem", letterSpacing: "0.22em" }}
        >
          {heading}
        </h2>
        <span className="flex-grow-1 border-top" />
      </div>
    )}
  </header>
)}

      <div
        ref={stageRef}
        role="group"
        aria-label={heading ?? "Clothing rail"}
        className="rr-stage"
        style={{ height: Math.round(railY + h + h * 0.05 + 12) }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={(e) => finishPointer(e, false)}
        onPointerCancel={(e) => finishPointer(e, true)}
        onPointerLeave={(e) => {
          if (
            e.pointerType === "mouse" &&
            pointer.current.id < 0 &&
            !size.carousel &&
            !document.activeElement?.matches("[data-garment]:focus-visible")
          )
            choose(null);
        }}
        onKeyDown={onKeyDown}
      >
        <div
          className="rr-rail"
          aria-hidden="true"
          style={{ top: railY - railR, height: railR * 2 }}
        >
          <div className="rr-rail-shadow" style={{ top: railR * 2 + 1 }} />
          <div className="rr-rail-bar" />
          <div className="rr-rail-ridges" />
          <div className="rr-bracket rr-bracket-l" />
          <div className="rr-bracket rr-bracket-r" />
        </div>

        {items.map((item, i) => {
          const turned = active === i;
          const backSrc = item.backImage || item.image;
          return (
            <button
              key={item.id}
              ref={(n) => (slots.current[i] = n)}
              type="button"
              data-garment={i}
              tabIndex={i === (active ?? focusIndex) ? 0 : -1}
              aria-label={item.name}
              aria-describedby={`${uid}-caption`}
              aria-pressed={turned}
              className="rr-slot"
              style={{
                top: railY - (HOOK_TOP / VB_H) * h,
                width: boxW,
                height: h,
                zIndex: turned ? 30 : 10 + i,
                transform: `translate3d(${((sim.current.x[i] ?? 0) - boxW / 2).toFixed(2)}px,0,0)`,
              }}
              onFocus={() => {
                setFocusIndex(i);
                if (pointer.current.id < 0) {
                  stop();
                  choose(i);
                }
              }}
              onClick={(e) => {
                const pending = pendingOpen.current;
                pendingOpen.current = -1;
                if (e.detail === 0 || pending === i) open(i);
              }}
            >
              <span
                ref={(n) => (swings.current[i] = n)}
                className="rr-fill"
                style={{ transformOrigin: `50% ${(HOOK_TOP / VB_H) * 100}%` }}
              >
                <span
                  aria-hidden="true"
                  className="rr-fill rr-shadow-wrap"
                  style={{
                    filter: `blur(${Math.max(3, h * 0.022).toFixed(1)}px)`,
                  }}
                >
                  <span
                    ref={(n) => (shadows.current[i] = n)}
                    className="rr-fill rr-shadow"
                    style={maskStyle(item.image)}
                  />
                </span>

                {item.sideImage && (
                  <span
                    ref={(n) => (sides.current[i] = n)}
                    className="rr-fill"
                    style={{
                      transform: `perspective(${PERSPECTIVE}px) rotateY(0deg)`,
                    }}
                  >
                    <img
                      className="rr-photo"
                      src={item.sideImage}
                      alt=""
                      draggable={false}
                      loading="lazy"
                    />
                  </span>
                )}

                <span
                  ref={(n) => (turns.current[i] = n)}
                  className="rr-fill rr-turn"
                  style={{
                    transform: `perspective(${PERSPECTIVE}px) rotateY(${REST}deg)`,
                    opacity: item.sideImage ? 0 : 1,
                  }}
                >
                  {["front", "back"].map((side) => {
                    const src = side === "back" ? backSrc : item.image;
                    return (
                      <span
                        key={side}
                        className={`rr-fill rr-face ${side === "back" ? "rr-face-back" : ""}`}
                      >
                        <span
                          ref={
                            side === "front"
                              ? (n) => (drapes.current[i] = n)
                              : undefined
                          }
                          className="rr-fill rr-drape"
                        >
                          <img
                            className="rr-photo"
                            src={src}
                            alt=""
                            draggable={false}
                            loading="lazy"
                          />
                          <span
                            ref={
                              side === "front"
                                ? (n) => (shades.current[i] = n)
                                : undefined
                            }
                            className="rr-fill rr-shade"
                            style={maskStyle(src)}
                          />
                        </span>
                      </span>
                    );
                  })}
                </span>

                {item.tag && (
                  <span
                    ref={(n) => (tags.current[i] = n)}
                    aria-hidden="true"
                    className="rr-tag"
                    style={{ top: (32 / VB_H) * h }}
                  >
                    <span className="rr-tag-string" />
                    <span className="rr-tag-card">{item.tag}</span>
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {size.carousel && count > 1 && (
        <div className="rr-dots" role="group" aria-label={labels.show}>
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`${labels.show} ${item.name}`}
              aria-current={carouselIndex === i}
              className={`rr-dot ${carouselIndex === i ? "is-on" : ""}`}
              onClick={() => {
                stop();
                choose(i);
              }}
            />
          ))}
        </div>
      )}

      <div className="rr-footer">
        <div id={`${uid}-caption`} aria-live="polite" className="rr-caption">
          <p key={current?.id ?? "caption"} className="rr-caption-title">
            {current ? current.name : caption}
          </p>
          {current?.description && (
            <p className="rr-caption-desc">{current.description}</p>
          )}
        </div>
        {action}
      </div>

      <Modal
        show={openIndex !== null}
        onHide={close}
        centered
        size="lg"
        contentClassName="rr-modal"
      >
        <Modal.Header
          closeButton
          closeLabel={labels.close}
          className="border-0"
        />
        {detailItem && (
          <Detail
            key={detailItem.id}
            item={detailItem}
            index={lastOpen.current}
            total={count}
            labels={labels}
            reduced={reduced}
          />
        )}
      </Modal>
    </section>
  );
}

function Detail({ item, index, total, labels, reduced }) {
  const [side, setSide] = useState("front");
  return (
    <Modal.Body className="rr-detail pt-0 pb-4 px-4">
      <div className="rr-flip">
        <div
          className={`rr-flip-inner ${side === "back" ? "is-back" : ""} ${reduced ? "no-motion" : ""}`}
        >
          <div className="rr-flip-face">
            <img src={item.image} alt={item.name} draggable={false} />
          </div>
          <div className="rr-flip-face rr-flip-back">
            <img src={item.backImage || item.image} alt="" draggable={false} />
          </div>
        </div>
      </div>

      <div className="rr-detail-copy">
        <p className="rr-detail-count">
          {index + 1} of {total}
        </p>
        <Modal.Title as="h3">{item.name}</Modal.Title>
        {item.description && (
          <p className="text-secondary">{item.description}</p>
        )}
        {item.tag && <p className="rr-detail-price">{item.tag}</p>}
        {item.details?.length > 0 && (
          <ul className="rr-chips">
            {item.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}
        <div
          className="btn-group"
          role="group"
          aria-label={`${labels.front} / ${labels.back}`}
        >
          {["front", "back"].map((face) => (
            <Button
              key={face}
              variant={side === face ? "dark" : "outline-dark"}
              size="sm"
              aria-pressed={side === face}
              onClick={() => setSide(face)}
            >
              {face === "front" ? labels.front : labels.back}
            </Button>
          ))}
        </div>
      </div>
    </Modal.Body>
  );
}
