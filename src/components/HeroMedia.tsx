import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { media } from "../data";

export default function HeroMedia() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [canLoad, setCanLoad] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 640px)");
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const update = () => {
      const allowed =
        !motion.matches &&
        !connection?.saveData &&
        (!mobile.matches || Boolean(media.hero.mobileVideo));
      setCanLoad(allowed);
      if (!allowed) video.current?.pause();
    };
    update();
    motion.addEventListener("change", update);
    mobile.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      mobile.removeEventListener("change", update);
    };
  }, []);

  async function toggle() {
    if (!video.current) return;
    if (playing) video.current.pause();
    else {
      try {
        await video.current.play();
      } catch {
        setPlaying(false);
      }
    }
  }

  return (
    <>
      <img
        className={`hero-image ${media.hero.isFactory ? "actual-factory" : ""}`}
        src={media.hero.poster}
        alt=""
        fetchPriority="high"
        width="880"
        height="560"
      />
      {media.hero.video && canLoad && !failed && (
        <video
          ref={video}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster={media.hero.poster}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        >
          {media.hero.mobileVideo && (
            <source
              src={media.hero.mobileVideo}
              media="(max-width: 640px)"
              type="video/mp4"
            />
          )}
          <source src={media.hero.video} type="video/mp4" />
        </video>
      )}
      {media.hero.video && canLoad && !failed && (
        <button
          className="video-control"
          onClick={toggle}
          aria-label={playing ? "Pause factory film" : "Play factory film"}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
          {playing ? "Pause film" : "Play film"}
        </button>
      )}
    </>
  );
}
