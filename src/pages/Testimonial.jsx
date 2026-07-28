import { useCallback, useEffect, useRef, useState } from "react";

import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import img1 from '../Asset/testimonial/testimonial001.png'
import img2 from '../Asset/testimonial/testimonial002.jpeg'
import img3 from '../Asset/testimonial/testimonial003.jpeg'

const testimonialData = [
  {
    id: 1,
    quote:
      "A Trusted Financial Partner Helping Families Build a Secure Future.",
    description:
      "Joining this chit fund has been one of the best financial decisions for my family. The entire process is transparent, reliable, and customer-friendly.",
    author: "Sengottayan",
    role: "Raj Motors",
    image:
      img1,
  },

  {
  id: 2,
    quote:
      "Your Reliable Partner for Safe and Smart Chit Fund Investments",
    description:
      "The timely auction amount helped me expand my tailoring business. The staff guided me throughout the process with complete transparency.",
    author: "Pradeep",
    role: "ARS Auto Finance Consulting",
    image:
     img2,
  },

 

  {
    id: 3,
    quote:
      "Your Trusted Partner for Smart Savings and Reliable  Growth.",
    description:
      "The flexible chit plans helped me save consistently and arrange funds for my daughter's higher education without financial stress.",
    author: "Saravanan",
    role: "Sarvana Agency",
    image:
      img3,
  },
];

function TestimonialSection() {
  const [testimonialCurrentSlide, setTestimonialCurrentSlide] = useState(0);

  const testimonialSliderRef = useRef(null);

  const testimonialTouchStart = useRef(0);

  const testimonialTouchEnd = useRef(0);

  const testimonialInterval = useRef(null);

  const testimonialLength = testimonialData.length;

  const testimonialNextSlide = useCallback(() => {
    setTestimonialCurrentSlide((prev) =>
      prev === testimonialLength - 1 ? 0 : prev + 1,
    );
  });

  const testimonialPrevSlide = () => {
    setTestimonialCurrentSlide((prev) =>
      prev === 0 ? testimonialLength - 1 : prev - 1,
    );
  };
  useEffect(() => {
    testimonialInterval.current = setInterval(() => {
      testimonialNextSlide();
    }, 5000);

    return () => clearInterval(testimonialInterval.current);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        testimonialNextSlide();
      }

      if (event.key === "ArrowLeft") {
        testimonialPrevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  const testimonialHandleTouchStart = (event) => {
    testimonialTouchStart.current = event.targetTouches[0].clientX;
  };

  const testimonialHandleTouchMove = (event) => {
    testimonialTouchEnd.current = event.targetTouches[0].clientX;
  };

  const testimonialHandleTouchEnd = () => {
    if (testimonialTouchStart.current - testimonialTouchEnd.current > 80) {
      testimonialNextSlide();
    }

    if (testimonialTouchEnd.current - testimonialTouchStart.current > 80) {
      testimonialPrevSlide();
    }
  };
  return (
    <section className="testimonial-mainsection">
      <h2 className="testimonial-topheading">
        <span className="testimonial-sepspan"> What our </span> members say
      </h2>
      <section className="testimonial-section">
        <button className="testimonial-prev-btn" onClick={testimonialPrevSlide}>
          <ChevronLeft size={28} />
        </button>

        <button className="testimonial-next-btn" onClick={testimonialNextSlide}>
          <ChevronRight size={28} />
        </button>

        <div
          ref={testimonialSliderRef}
          className="testimonial-slider"
          onTouchStart={testimonialHandleTouchStart}
          onTouchMove={testimonialHandleTouchMove}
          onTouchEnd={testimonialHandleTouchEnd}
        >
          {testimonialData.map((item, index) => (
            <div
              key={item.id}
              className={`testimonial-slide ${
                index === testimonialCurrentSlide ? "testimonial-active" : ""
              }`}
            >
              <div className="testimonial-container">
                {/* Left Content */}

                <div className="testimonial-content">
                  <h2 className="testimonial-quote">{item.quote}</h2>

                  <p className="testimonial-description">{item.description}</p>

                  <div className="testimonial-author-wrapper">
                    <h3 className="testimonial-author">{item.author}</h3>

                    <p className="testimonial-role">{item.role}</p>
                  </div>

                  <div className="testimonial-pagination">
                    {testimonialData.map((_, dotIndex) => (
                      <button
                        key={dotIndex}
                        onClick={() => setTestimonialCurrentSlide(dotIndex)}
                        className={`testimonial-dot ${
                          testimonialCurrentSlide === dotIndex
                            ? "testimonial-dot-active"
                            : ""
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Image */}

                <div className="testimonial-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.author}
                    className="testimonial-image"
                  />

                  <div className="testimonial-overlay"></div>

                  <button className="testimonial-watch-btn">
                    <span className="testimonial-play-icon">
                      <Play size={18} fill="white" />
                    </span>

                    <span>Watch Story</span>
                  </button>

                  <div className="testimonial-image-info">
                    <h3 className="testimonial-image-name">{item.author}</h3>

                    <div className="testimonial-divider"></div>

                    <p className="testimonial-image-role">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
export default TestimonialSection;
