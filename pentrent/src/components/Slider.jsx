import { useState, useEffect } from 'react';
import { slides } from '../data';

const Slider = () => {
  const [current, setCurrent] = useState(0);
  const total = slides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total]);

  const goTo = (idx) => {
    setCurrent((idx + total) % total);
  };

  return (
    <div className="slider-wrap" id="discover">
      <div className="slider-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((slide, index) => (
          <div key={index} className="slide">
            <img src={slide.img} alt={`Slide ${index + 1}`} />
            <div className="slide-label tl">{slide.labels[0]}</div>
            <div className="slide-label br">{slide.labels[1]}</div>
          </div>
        ))}
      </div>
      <button className="sl-btn prev" onClick={() => goTo(current - 1)}>&#8249;</button>
      <button className="sl-btn next" onClick={() => goTo(current + 1)}>&#8250;</button>
      <div className="dots">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`dot ${index === current ? 'active' : ''}`}
            onClick={() => goTo(index)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Slider;