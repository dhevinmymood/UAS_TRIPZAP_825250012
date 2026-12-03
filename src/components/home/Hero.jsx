import { useEffect, useRef } from "react";
import { Carousel } from "bootstrap";
import Pic from "../Pic.jsx";
import { heroSlides } from "../../data/data.js";

// Slider hero Home: Bootstrap Carousel (fade), auto-play 6 detik + panah kiri/kanan
export default function Hero() {
  const carouselRef = useRef(null);

  // Aktifkan carousel Bootstrap (auto-play 6 detik)
  useEffect(() => {
    const carousel = new Carousel(carouselRef.current, { interval: 6000, ride: "carousel" });
    return () => carousel.dispose();
  }, []);

  return (
    <section className="hero">
      <div id="heroCarousel" className="carousel slide carousel-fade" ref={carouselRef}>
        <div className="carousel-inner">
          {heroSlides.map((s, i) => (
            <div key={s.title} className={`carousel-item ${i === 0 ? "active" : ""}`}>
              <div className="hero-slide">
                <Pic name={s.img} className="hero-bg" />
                <div className="hero-overlay" />
                <div className="hero-content">
                  <h1>{s.title}</h1>
                  <p>{s.text}</p>
                  <a href="#" className="btn-outline-light-x" onClick={(e) => e.preventDefault()}>
                    Discover More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tombol prev/next: pakai data-bs-slide milik Bootstrap */}
      <button className="arrow arrow-left" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev" aria-label="Sebelumnya">
        <i className="fa-solid fa-angle-left" />
      </button>
      <button className="arrow arrow-right solid" type="button" data-bs-target="#heroCarousel" data-bs-slide="next" aria-label="Berikutnya">
        <i className="fa-solid fa-angle-right" />
      </button>
    </section>
  );
}