import { useEffect, useRef, useState, type ReactNode } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clamp01, lerp, mapRange } from "../lib/motion";
import { useIsCompact, useReducedMotion } from "../lib/useMediaQuery";

const RAW_IMG = "/media/Imagee.png";
const SLICED_IMG = "/media/Imafgg.png";
const GRILL_VIDEO_MP4 = "/media/grill.mp4";
const GRILL_VIDEO_WEBM = "/media/grill.webm";
const GRILL_POSTER = "/media/grill-poster.jpg";

// Phase boundaries along the 0..1 scroll progress of the pinned section.
const P1_END = 0.15; // raw photo holds
const CROSSFADE_END = 0.24; // photo -> video crossfade completes
const P2_END = 0.7; // video scrub window ends
const P3_SETTLE = 0.86; // sliced photo fully resolved, rest is held stillness

export default function ScrollHero() {
  const reducedMotion = useReducedMotion();
  const isCompact = useIsCompact();

  if (reducedMotion) {
    return <StaticHero />;
  }

  return <ScrubbingHero isCompact={isCompact} />;
}

function ScrubbingHero({ isCompact }: { isCompact: boolean }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rawImgRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const slicedImgRef = useRef<HTMLImageElement>(null);
  const kickerRef = useRef<HTMLDivElement>(null);
  const readoutFireRef = useRef<HTMLDivElement>(null);
  const readoutRestRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  const rawProgress = useRef(0);
  const smoothProgress = useRef(0);
  const videoDuration = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onLoaded = () => {
      videoDuration.current = video.duration || 0;
    };
    video.addEventListener("loadedmetadata", onLoaded);
    if (video.readyState >= 1) onLoaded();

    // On touch/compact devices, seeking a video every frame is expensive.
    // Let it play natively in a loop instead; scroll still drives the
    // crossfade + framing, just not per-frame currentTime writes.
    if (isCompact) {
      video.loop = true;
      video.play().catch(() => {});
    }

    return () => video.removeEventListener("loadedmetadata", onLoaded);
  }, [isCompact]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const trigger = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        rawProgress.current = self.progress;
      },
    });

    let rafId: number;
    const tick = () => {
      // Own lerp pass on top of scroll progress: this is what keeps the
      // video scrub and crossfades from jumping between scroll events.
      smoothProgress.current = lerp(
        smoothProgress.current,
        rawProgress.current,
        0.09
      );
      applyFrame(smoothProgress.current);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    function applyFrame(p: number) {
      const rawImg = rawImgRef.current;
      const video = videoRef.current;
      const slicedImg = slicedImgRef.current;
      if (!rawImg || !video || !slicedImg) return;

      // Phase 1 -> 2: raw photo settles, then dissolves into the video.
      const rawOpacity = 1 - mapRange(p, P1_END, CROSSFADE_END, 0, 1);
      const settle = clamp01(p / P1_END);
      const rawScale = lerp(1.03, 1.0, settle);
      const rawShift = lerp(6, 0, settle);
      rawImg.style.opacity = String(rawOpacity);
      rawImg.style.transform = `scale(${rawScale}) translateY(${rawShift}px)`;

      // Phase 2: video fades in, scrubs across the whole window, then
      // Phase 3: pulls back and fades under the sliced photo.
      const videoOpacityIn = mapRange(p, P1_END, CROSSFADE_END, 0, 1);
      const videoOpacityOut = 1 - mapRange(p, P2_END, P3_SETTLE, 0, 1);
      const videoOpacity = Math.min(videoOpacityIn, videoOpacityOut);
      const pullback = mapRange(p, P2_END, 1, 0, 1);
      const videoScale = lerp(1, 0.92, pullback);
      const videoShift = lerp(0, -22, pullback);
      video.style.opacity = String(videoOpacity);
      video.style.transform = `scale(${videoScale}) translateY(${videoShift}px)`;

      if (!isCompact && videoDuration.current > 0) {
        const scrubProgress = mapRange(p, P1_END, P2_END, 0, 1);
        const targetTime = scrubProgress * videoDuration.current;
        if (Math.abs(video.currentTime - targetTime) > 0.008) {
          video.currentTime = targetTime;
        }
      }

      // Phase 3: sliced plate resolves into focus and holds.
      const slicedOpacity = mapRange(p, P2_END, P3_SETTLE, 0, 1);
      const slicedScale = lerp(1.05, 1.0, clamp01(slicedOpacity));
      slicedImg.style.opacity = String(slicedOpacity);
      slicedImg.style.transform = `scale(${slicedScale})`;

      // Overlay typography: present only briefly per phase so nothing
      // competes with the imagery for more than a beat.
      if (kickerRef.current) {
        kickerRef.current.style.opacity = String(
          1 - mapRange(p, 0, P1_END * 0.9, 0, 1)
        );
      }
      if (scrollCueRef.current) {
        scrollCueRef.current.style.opacity = String(
          1 - mapRange(p, 0, P1_END * 0.6, 0, 1)
        );
      }
      if (readoutFireRef.current) {
        const fireIn = mapRange(p, P1_END + 0.03, P1_END + 0.1, 0, 1);
        const fireOut = 1 - mapRange(p, P2_END - 0.12, P2_END - 0.02, 0, 1);
        readoutFireRef.current.style.opacity = String(
          Math.min(fireIn, fireOut)
        );
      }
      if (readoutRestRef.current) {
        readoutRestRef.current.style.opacity = String(
          mapRange(p, P3_SETTLE - 0.04, P3_SETTLE + 0.05, 0, 1)
        );
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      trigger.kill();
    };
  }, [isCompact]);

  return (
    <section
      ref={wrapperRef}
      className="relative h-[300vh]"
      aria-label="Ритуал рибая: от сырого мяса к огню и покою"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-ink">
        <img
          ref={rawImgRef}
          src={RAW_IMG}
          alt="Сырой рибай с выраженной мраморностью на чёрном камне, рядом кристаллы соли"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ willChange: "transform, opacity" }}
        />
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-0"
          poster={GRILL_POSTER}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{ willChange: "transform, opacity" }}
        >
          <source src={GRILL_VIDEO_MP4} type="video/mp4" />
          <source src={GRILL_VIDEO_WEBM} type="video/webm" />
        </video>
        <img
          ref={slicedImgRef}
          src={SLICED_IMG}
          alt="Нарезанный рибай, разложенный веером на чёрном сланце"
          className="absolute inset-0 h-full w-full object-cover opacity-0"
          style={{ willChange: "transform, opacity" }}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />

        <div
          ref={kickerRef}
          className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center gap-5 px-6 text-center"
        >
          <span className="kicker">Философия рибая</span>
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] text-bone sm:text-5xl md:text-6xl">
            Стейк — это не подача.
            <br />
            Это последовательность.
          </h1>
        </div>

        <div
          ref={readoutFireRef}
          className="pointer-events-none absolute bottom-10 right-6 text-right opacity-0 sm:bottom-14 sm:right-12"
        >
          <p className="data-tag">поверхность 260°C</p>
          <p className="data-tag">90 сек / сторона</p>
        </div>

        <div
          ref={readoutRestRef}
          className="pointer-events-none absolute bottom-10 left-6 opacity-0 sm:bottom-14 sm:left-12"
        >
          <p className="data-tag">выдержка 28 суток</p>
          <p className="data-tag">срез поперёк волокна</p>
        </div>

        <div
          ref={scrollCueRef}
          className="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest2 text-bone/60">
            Прокрутите
          </span>
          <span className="h-8 w-px bg-bone/40" />
        </div>
      </div>
    </section>
  );
}

/** prefers-reduced-motion: no pin, no scrub — a plain, in-flow sequence. */
function StaticHero() {
  return (
    <section
      className="flex flex-col"
      aria-label="Ритуал рибая: от сырого мяса к огню и покою"
    >
      <RevealPanel
        src={RAW_IMG}
        alt="Сырой рибай с выраженной мраморностью на чёрном камне, рядом кристаллы соли"
      >
        <span className="kicker">Философия рибая</span>
        <h1 className="max-w-2xl font-display text-4xl font-medium leading-[1.1] text-bone sm:text-5xl">
          Стейк — это не подача. Это последовательность.
        </h1>
      </RevealPanel>
      <RevealPanel src={GRILL_POSTER} alt="Рибай на решётке в момент обжарки">
        <p className="data-tag">поверхность 260°C · 90 сек / сторона</p>
      </RevealPanel>
      <RevealPanel
        src={SLICED_IMG}
        alt="Нарезанный рибай, разложенный веером на чёрном сланце"
      >
        <p className="data-tag">выдержка 28 суток · срез поперёк волокна</p>
      </RevealPanel>
    </section>
  );
}

function RevealPanel({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden bg-ink"
    >
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />
      <div
        className={`relative flex flex-col items-center gap-5 px-6 text-center transition-opacity duration-700 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
