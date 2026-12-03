import { useEffect, useRef } from "react";
import { Carousel } from "bootstrap";
import Pic from "../Pic.jsx";
import Reveal from "../Reveal.jsx";
import SectionTitle from "../SectionTitle.jsx";
import { testimonialsHome } from "../../data/data.js";

// Testimoni pelanggan dalam bentuk Bootstrap Carousel (auto-play 5 detik)
export default function TestimonialsHome() {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = new Carousel(carouselRef.current, { interval: 5000, ride: "carousel" });
    return () => carousel.dispose();
  }, []);

  return (
    <section className="testi-home">
      <Pic name="testi-bg" className="testi-bg" />
      <div className="testi-shade light" />
      <div className="container testi-inner">
        <Reveal>
          <SectionTitle script="Testimonials" title="The Best Days Are Spent" light />
        </Reveal>

        <div id="testiCarousel" className="carousel slide" ref={carouselRef}>
          {/* Indikator (titik-titik) */}
          <div className="carousel-indicators testi-dots">
            {testimonialsHome.map((t, i) => (
              <button
                key={t.name}
                type="button"
                data-bs-target="#testiCarousel"
                data-bs-slide-to={i}
                className={i === 0 ? "active" : ""}
                aria-current={i === 0 ? "true" : undefined}
                aria-label={`Testimoni ${i + 1}`}
              />
            ))}
          </div>

          <div className="carousel-inner">
            {testimonialsHome.map((t, i) => (
              <div key={t.name} className={`carousel-item ${i === 0 ? "active" : ""}`}>
                <div className="testi-item">
                  <p>{t.text}</p>
                  <Pic name={t.img} className="testi-avatar" />
                  <h5>{t.name}</h5>
                </div>
              </div>
            ))}
          </div>

          <button className="carousel-control-prev testi-ctrl" type="button" data-bs-target="#testiCarousel" data-bs-slide="prev" aria-label="Sebelumnya">
            <i className="fa-solid fa-angle-left" />
          </button>
          <button className="carousel-control-next testi-ctrl" type="button" data-bs-target="#testiCarousel" data-bs-slide="next" aria-label="Berikutnya">
            <i className="fa-solid fa-angle-right" />
          </button>
        </div>
      </div>
    </section>
  );
}