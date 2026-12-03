import { useEffect, useRef } from "react";
import { Carousel } from "bootstrap";
import Pic from "../Pic.jsx";
import { heroTwoSlides } from "../../data/data.js";

// Hero Home Two: Bootstrap Carousel (fade), judul besar kiri-bawah, tombol Discover More + tombol play
export default function HeroTwo() {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = new Carousel(carouselRef.current, { interval: 6000, ride: "carousel" });
    return () => carousel.dispose();
  }, []);

  return (
    <section className="hero hero-two">
      <div id="heroTwoCarousel" className="carousel slide carousel-fade" ref={carouselRef}>
        <div className="carousel-inner">
          {heroTwoSlides.map((s, i) => (
            <div key={s.img} className={`carousel-item ${i === 0 ? "active" : ""}`}>
              <div className="hero-slide">
                <Pic name={s.img} className="hero-bg" />
                <div className="hero-overlay soft" />
                <div className="container hero-two-content">
                  <h1>{s.title}</h1>
                  <p>
                    Yachting is one of life's greatest pleasures! We help create unforgettable yacht charters from start to
                    finish.
                  </p>
                  <div className="hero-two-actions">
                    <a href="#" className="btn-ghost" onClick={(e) => e.preventDefault()}>
                      Discover More
                    </a>
                    <button className="dash-play" aria-label="Play video">
                      <i className="fa-solid fa-play" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="arrow arrow-left glass" type="button" data-bs-target="#heroTwoCarousel" data-bs-slide="prev" aria-label="Sebelumnya">
        <i className="fa-solid fa-angle-left" />
      </button>
      <button className="arrow arrow-right glass" type="button" data-bs-target="#heroTwoCarousel" data-bs-slide="next" aria-label="Berikutnya">
        <i className="fa-solid fa-angle-right" />
      </button>
    </section>
  );
}