import { useState } from "react";
import {
  GraduationCap,
  BookOpen,
  ShieldCheck,
  MonitorSmartphone,
  BadgeCheck,
  X,
} from "lucide-react";
import certificateimg from "../Asset/aboutimage/IMG-20260710-WA0398.jpg";

function Certificate() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const features = [
    {
      id: 1,
      icon: <GraduationCap size={28} />,
      title: "Government Registered",
      description:
        "Our chit fund company is officially registered under the applicable regulations, ensuring transparent operation.",
    },
    {
      id: 2,
      icon: <BookOpen size={28} />,
      title: "ISO Certified Quality",
      description:
        " Our ISO certification reflects our commitment to maintaining high-quality service standards, efficient processes.",
    },
    {
      id: 3,
      icon: <MonitorSmartphone size={28} />,
      title: "Trusted & Compliant",
      description:
        "We follow strict regulatory guidelines and ethical business practices to provide secure, reliable.",
    },
    {
      id: 4,
      icon: <ShieldCheck size={28} />,
      title: "Customer Assurance",
      description:
        "Every certificate we hold demonstrates our dedication to financial security, operational excellence, and building long-term.",
    },
  ];

  return (
    <div>
      <section className="certificate">
        <div className="certificate-container">
          {/* Header */}

          <div className="certificate-header">
            <span className="certificate-subtitle">CERTIFICATE</span>

            <h2 className="certificate-title">
              Our Certifications & <span>Compliance</span>
            </h2>

            <p className="certificate-description">
              We are committed to transparency, trust, and legal compliance.
              <br></br> providing secure and reliable chit fund services.
            </p>
          </div>

          {/* Content */}

          <div className="certificate-wrapper">
            {/* Left */}

            <div className="certificate-left">
              <div
                className="certificate-card"
                role="button"
                tabIndex={0}
                onClick={openModal}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openModal();
                  }
                }}
              >
                <div className="certificate-image">
                  <img
                    className="certificate-image-photo"
                    src={certificateimg}
                    alt="Completion certificate awarded after successful plan completion"
                    loading="lazy"
                  />
                  <div className="certificate-image-overlay">
                    <span>Tap to view full certificate</span>
                  </div>
                </div>

                <div className="certificate-note">
                  <BadgeCheck size={20} className="certificate-note-icon" />

                  <span>
                    Completion certificate awarded after successful plan
                    completion.
                  </span>
                </div>
              </div>
            </div>

            {/* Right */}

            <div className="certificate-right">
              <div className="certificate-grid">
                {features.map((item) => (
                  <div className="certificate-feature" key={item.id}>
                    <div className="certificate-content">
                      <div className="certificate-icon">{item.icon}</div>

                      <h3 className="certificate-feature-title">
                        {item.title}
                      </h3>

                      <p className="certificate-feature-description">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div className="certificate-modal-backdrop" onClick={closeModal}>
          <div
            className="certificate-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Certificate preview"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="certificate-modal-close"
              onClick={closeModal}
              aria-label="Close certificate preview"
            >
              <X size={22} />
            </button>

            <img
              src={certificateimg}
              alt="Expanded certificate preview"
              className="certificate-modal-image"
            />
          </div>
        </div>
      )}
    </div>
  );
}
export default Certificate;
