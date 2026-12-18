import React, { useRef, useEffect, useState } from "react";
import { Gauge } from "lucide-react";

export const KineticScrollSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [speedKmh, setSpeedKmh] = useState(12.4);

  const targetTimeRef = useRef(0);
  const animationFrameRef = useRef<number | null>(null);
  const isVideoUnlockedRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    const unlockVideo = () => {
      if (isVideoUnlockedRef.current || !video) return;
      video
        .play()
        .then(() => {
          video.pause();
          isVideoUnlockedRef.current = true;
        })
        .catch(() => {});
    };

    const updateScrollProgress = () => {
      if (!containerRef.current || !video) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalHeight = rect.height - windowHeight;

      if (totalHeight <= 0) return;

      const currentScroll = Math.max(0, -rect.top);
      const progress = Math.min(1, Math.max(0, currentScroll / totalHeight));

      setScrollProgress(progress);
      setSpeedKmh(Number((12.4 + progress * 28.6).toFixed(1)));

      if (video.duration && !isNaN(video.duration)) {
        targetTimeRef.current = progress * video.duration;
      }
    };

    let lastSeekTime = 0;
    const smoothVideoSeek = () => {
      if (video && video.duration && !isNaN(video.duration)) {
        const targetTime = targetTimeRef.current;
        const diff = Math.abs(video.currentTime - targetTime);
        const now = performance.now();

        const isTouch =
          "ontouchstart" in window || navigator.maxTouchPoints > 0;
        const minSeekInterval = isTouch ? 32 : 16;

        if (
          diff > 0.02 &&
          !video.seeking &&
          now - lastSeekTime >= minSeekInterval
        ) {
          lastSeekTime = now;

          if (
            "fastSeek" in video &&
            typeof (video as any).fastSeek === "function"
          ) {
            try {
              (video as any).fastSeek(targetTime);
            } catch {
              video.currentTime = targetTime;
            }
          } else {
            video.currentTime = targetTime;
          }
        }
      }

      animationFrameRef.current = requestAnimationFrame(smoothVideoSeek);
    };

    const handleLoadedMetadata = () => {
      if (video && video.duration && !isNaN(video.duration)) {
        targetTimeRef.current = scrollProgress * video.duration;
      }
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);

    const onScroll = () => {
      unlockVideo();
      updateScrollProgress();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchmove", onScroll, { passive: true });
    window.addEventListener("touchstart", unlockVideo, {
      passive: true,
      once: true,
    });

    updateScrollProgress();
    animationFrameRef.current = requestAnimationFrame(smoothVideoSeek);

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchmove", onScroll);
      window.removeEventListener("touchstart", unlockVideo);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <section
      id="reel"
      ref={containerRef}
      style={{
        position: "relative",
        height: "240vh",
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-main)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      {/* STICKY FULLSCREEN VIDEO CANVAS */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          minHeight: "100dvh",
          width: "100%",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* VIDEO SCRUBBING BG */}
        <video
          ref={videoRef}
          src="/run.mp4"
          muted
          playsInline
          // @ts-ignore
          webkit-playsinline="true"
          preload="auto"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: `grayscale(25%) contrast(${1 + scrollProgress * 0.25}) brightness(${0.85 - scrollProgress * 0.2})`,
            transform: `scale(${1 + scrollProgress * 0.1})`,
            transition: "transform 0.1s ease-out",
          }}
        />

        {/* EDITORIAL VIGNETTE OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.28) 0%, rgba(0, 0, 0, 0.88) 90%)",
            pointerEvents: "none",
          }}
        />

        {/* HUD TELEMETRY OVERLAY */}
        <div
          style={{
            position: "absolute",
            top: "86px",
            left: "24px",
            right: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px",
            zIndex: 10,
            pointerEvents: "none",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              className="animate-rec"
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: "var(--accent-copper)",
              }}
            />
            <span
              className="font-display"
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: "var(--accent-sand)",
                textTransform: "uppercase",
              }}
            >
              SCROLL REEL · RUN.MP4
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              className="font-display"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.72rem",
                color: "var(--text-main)",
                fontWeight: 600,
                letterSpacing: "0.12em",
              }}
            >
              <Gauge
                style={{
                  width: "14px",
                  height: "14px",
                  color: "var(--accent-sand)",
                }}
              />
              <span>{speedKmh} KM/H</span>
            </div>
            <div
              style={{
                fontSize: "0.72rem",
                color: "var(--accent-sand)",
                fontFamily: "monospace",
              }}
            >
              F:{Math.floor(scrollProgress * 240)}/240
            </div>
          </div>
        </div>

        {/* DYNAMIC SCROLL TEXT CONTAINER */}
        <div
          style={{
            position: "relative",
            zIndex: 20,
            textAlign: "center",
            maxWidth: "820px",
            width: "100%",
            height: "280px",
            padding: "0 20px",
            boxSizing: "border-box",
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* STAGE 1 */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 16px",
              boxSizing: "border-box",
              opacity: scrollProgress < 0.35 ? 1 - scrollProgress * 2.8 : 0,
              transform: `translateY(${-scrollProgress * 50}px)`,
              transition: "opacity 0.2s ease, transform 0.2s ease",
            }}
          >
            <div className="badge-tag" style={{ marginBottom: "16px" }}>
              01 · Scroll Interativo
            </div>
            <h2
              className="font-editorial"
              style={{
                fontSize: "clamp(1.7rem, 5.2vw, 3.6rem)",
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              DESLIZE PARA{" "}
              <span style={{ color: "var(--accent-sand)" }}>CONTROLAR A CENA</span>
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "clamp(0.88rem, 2.4vw, 1.05rem)",
                lineHeight: 1.5,
                maxWidth: "540px",
              }}
            >
              O movimento da sua tela controla o tempo e a velocidade da gravação em tempo real.
            </p>
          </div>

          {/* STAGE 2 */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 16px",
              boxSizing: "border-box",
              opacity: scrollProgress >= 0.35 && scrollProgress < 0.7 ? 1 : 0,
              transform: `scale(${scrollProgress >= 0.35 && scrollProgress < 0.7 ? 1 : 0.94})`,
              transition: "all 0.3s ease",
            }}
          >
            <div className="badge-tag" style={{ marginBottom: "16px" }}>
              02 · 240 FPS High Speed Action
            </div>
            <h2
              className="font-editorial"
              style={{
                fontSize: "clamp(1.7rem, 5.2vw, 3.6rem)",
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              CAPTURA DE{" "}
              <span style={{ color: "var(--accent-sand)" }}>ALTO IMPACTO</span>
            </h2>
            <p
              style={{
                color: "var(--text-main)",
                fontSize: "clamp(0.88rem, 2.4vw, 1.05rem)",
                lineHeight: 1.5,
                maxWidth: "540px",
              }}
            >
              Cada passada, textura e tensão muscular registrada em câmera ultra lenta.
            </p>
          </div>

          {/* STAGE 3 */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 16px",
              boxSizing: "border-box",
              opacity: scrollProgress >= 0.7 ? 1 : 0,
              transform: `translateY(${(1 - scrollProgress) * 40}px)`,
              transition: "all 0.3s ease",
            }}
          >
            <div className="badge-tag" style={{ marginBottom: "16px" }}>
              03 · Próxima Produção
            </div>
            <h2
              className="font-editorial"
              style={{
                fontSize: "clamp(1.7rem, 5.2vw, 3.6rem)",
                fontWeight: 700,
                lineHeight: 0.98,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
                marginBottom: "14px",
              }}
            >
              PRONTO PARA{" "}
              <span style={{ color: "var(--accent-sand)" }}>GRAVAR SUA MARCA?</span>
            </h2>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "clamp(0.88rem, 2.4vw, 1.05rem)",
                lineHeight: 1.5,
                maxWidth: "540px",
              }}
            >
              Fale diretamente com nossa produção abaixo e tire seu próximo projeto do papel.
            </p>
          </div>
        </div>

        {/* BOTTOM PROGRESS BAR */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "2px",
            backgroundColor: "rgba(239, 239, 239, 0.12)",
            zIndex: 30,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${scrollProgress * 100}%`,
              backgroundColor: "var(--accent-sand)",
              transition: "width 0.1s linear",
            }}
          />
        </div>
      </div>
    </section>
  );
};
