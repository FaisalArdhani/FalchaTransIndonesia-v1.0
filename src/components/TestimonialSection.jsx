import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "./SectionHeading.jsx";
import { ScrollReveal } from "./ScrollReveal.jsx";

const testimonials = [
  {
    name: "VN",
    vehicle: "New Avanza 2019",
    text: "Terima kasih, sangat puas dengan pelayanannya.",
  },
  {
    name: "CC",
    vehicle: "All New Avanza 2022",
    text: "Mantap, mobil bersih, driver tepat waktu dan kemarin dapat upgrade ke Zenix. Mantap banget, pokoknya.",
  },
  {
    name: "Christian David Cahya",
    vehicle: "New Innova Reborn Facelift",
    text: "Sudah tidak bisa dihitung jari menyewa mobil di sini, rekomendasi banget deh pokoknya.",
  },
  {
    name: "Muhamad Andira Barmana",
    vehicle: "M6",
    text: "Saya di-upgrade dari BYD M6 menjadi Aletra. Mobilnya nyaman dan sopirnya baik.",
  },
  {
    name: "Rissa Yaresya Setiadji",
    vehicle: "All New Innova Zenix",
    text: "Mobilnya bersih jadi nyaman untuk bawa tamu dan drivernya mengemudi dengan baik. Walau perjalanan panjang, tidak terasa terlalu berat dan melelahkan.",
  },
];

function ProfileIcon() {
  return (
    <span className="testimonial-card__avatar" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="3.4" />
        <path d="M5.5 20c.5-3.7 2.9-5.6 6.5-5.6s6 1.9 6.5 5.6" />
      </svg>
    </span>
  );
}

function Stars() {
  return (
    <span className="testimonial-card__stars" role="img" aria-label="5 dari 5 bintang">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 24 24" aria-hidden="true">
          <path d="m12 2.8 2.8 5.7 6.3.9-4.55 4.45 1.08 6.28L12 17.17l-5.63 2.96 1.08-6.28L2.9 9.4l6.3-.9L12 2.8Z" />
        </svg>
      ))}
      <span>5.0</span>
    </span>
  );
}

export function TestimonialSection() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const scrollToReview = (direction) => {
    const track = trackRef.current;
    const firstCard = track?.querySelector(".testimonial-card");
    if (!track || !firstCard) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = firstCard.getBoundingClientRect().width + gap;
    const maxIndex = Math.max(0, testimonials.length - Math.round(track.clientWidth / step));
    const nextIndex = direction === "next"
      ? (activeIndex >= maxIndex ? 0 : activeIndex + 1)
      : (activeIndex <= 0 ? maxIndex : activeIndex - 1);

    track.scrollTo({ left: nextIndex * step, behavior: "smooth" });
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const updateActiveIndex = () => {
      const firstCard = track.querySelector(".testimonial-card");
      if (!firstCard) return;
      const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = firstCard.getBoundingClientRect().width + gap;
      if (step) setActiveIndex(Math.round(track.scrollLeft / step));
    };

    track.addEventListener("scroll", updateActiveIndex, { passive: true });
    return () => track.removeEventListener("scroll", updateActiveIndex);
  }, []);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => scrollToReview("next"), 5000);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused]);

  return (
    <ScrollReveal className="section section--testimonials section--paper" id="ulasan" delay={0.08}>
      <SectionHeading
        eyebrow="Ulasan pelanggan"
        title="Cerita perjalanan bersama kami"
        text="Pengalaman pelanggan yang telah menggunakan layanan Falcha Trans Indonesia."
      />
      <div
        className="testimonial-carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
        }}
      >
      <div className="testimonial-grid" ref={trackRef} aria-live="off">
        {testimonials.map((review) => (
          <article className="testimonial-card" key={review.name}>
            <header className="testimonial-card__header">
              <ProfileIcon />
              <div className="testimonial-card__identity">
                <h3>{review.name}</h3>
                <p>{review.vehicle}</p>
              </div>
              <Stars />
            </header>
            <p className="testimonial-card__text">“{review.text}”</p>
          </article>
        ))}
      </div>
      <div className="testimonial-carousel__controls">
        <button className="testimonial-carousel__arrow" type="button" aria-label="Ulasan sebelumnya" onClick={() => scrollToReview("previous")}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
        </button>
        <div className="testimonial-carousel__dots" role="group" aria-label="Pilih ulasan">
          {testimonials.map((review, index) => (
            <button
              className={index === activeIndex ? "is-active" : ""}
              key={review.name}
              type="button"
              aria-label={`Tampilkan ulasan ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => {
                const track = trackRef.current;
                const firstCard = track?.querySelector(".testimonial-card");
                if (!track || !firstCard) return;
                const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
                track.scrollTo({ left: index * (firstCard.getBoundingClientRect().width + gap), behavior: "smooth" });
                setActiveIndex(index);
              }}
            />
          ))}
        </div>
        <button className="testimonial-carousel__arrow" type="button" aria-label="Ulasan berikutnya" onClick={() => scrollToReview("next")}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
        </button>
      </div>
      </div>
    </ScrollReveal>
  );
}
