import React from "react";


import {
  Users,
  Star,
  IndianRupee,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import familyImage from "../Asset/Suessstory/impact1.jpg";

const impactCards = [
  {
    id: 1,
    icon: <Users size={34} strokeWidth={2.2} />,
    number: "15,000+",
    title: "Happy Members",
    description:
      "Serving thousands of satisfied families across multiple cities.",
    bg: "videoimpact-green",
    iconbg: "videoimpact-green-icon",
  },
  {
    id: 2,
    icon: <Star size={34} strokeWidth={2.2} />,
    number: "98%",
    title: "Customer Satisfaction",
    description:
      "Consistently rated highly for trust, service, and transparency.",
    bg: "videoimpact-blue",
    iconbg: "videoimpact-blue-icon",
  },
  {
    id: 3,
    icon: <IndianRupee size={34} strokeWidth={2.2} />,
    number: "₹500+ Crore",
    title: "Funds Disbursed",
    description:
      "Helping members achieve personal, educational, and business goals.",
    bg: "videoimpact-yellow",
    iconbg: "videoimpact-yellow-icon",
  },
  {
    id: 4,
    icon: <ShieldCheck size={34} strokeWidth={2.2} />,
    number: "25+ Years",
    title: "Trusted Experience",
    description:
      "Delivering reliable chit fund services with integrity and professionalism.",
    bg: "videoimpact-purple",
    iconbg: "videoimpact-purple-icon",
  },
];
 const impactData = [
  {
    id: 1,
    icon: Users,
    number: "15,000+",
    title: "Happy Members",
    description:
      "Serving thousands of satisfied families across multiple cities.",
    cardClass: "videoimpact-green",
    iconClass: "videoimpact-green-icon",
  },

  {
    id: 2,
    icon: Star,
    number: "98%",
    title: "Customer Satisfaction",
    description:
      "Consistently rated highly for trust, service, and transparency.",
    cardClass: "videoimpact-blue",
    iconClass: "videoimpact-blue-icon",
  },

  {
    id: 3,
    icon: IndianRupee,
    number: "₹500+ Crore",
    title: "Funds Disbursed",
    description:
      "Helping members achieve personal, educational, and business goals.",
    cardClass: "videoimpact-yellow",
    iconClass: "videoimpact-yellow-icon",
  },

  {
    id: 4,
    icon: ShieldCheck,
    number: "25+ Years",
    title: "Trusted Experience",
    description:
      "Delivering reliable chit fund services with integrity and professionalism.",
    cardClass: "videoimpact-purple",
    iconClass: "videoimpact-purple-icon",
  },
];
const VideoImpact = () => {
  return (
    <section className="videoimpact-section">
      {/* Decorative Background */}
      <div className="videoimpact-bg-circle one"></div>
      <div className="videoimpact-bg-circle two"></div>
      <div className="videoimpact-bg-line"></div>

      <div className="videoimpact-container">
        {/* LEFT CONTENT */}

        <div className="videoimpact-left">
          <div className="videoimpact-badge">
            <span className="videoimpact-dot"></span>

            <span>OUR IMPACT</span>
          </div>

          <h2 className="videoimpact-heading">
            Creating Financial Success
            <br />
            <span>Across Communities</span>
          </h2>

          <p className="videoimpact-description">
            Our growing member family and years of trusted service reflect the
            confidence thousands of customers place in us every day. We proudly
            support families in achieving financial security, education,
            business growth, and long-term prosperity through trusted chit fund
            solutions.
          </p>

          {/* Statistics Grid */}

          <div className="videoimpact-grid">
            {impactCards.map((card) => (
              <div key={card.id} className={`videoimpact-card ${card.bg}`}>
                <div className={`videoimpact-icon ${card.iconbg}`}>
                  {card.icon}
                </div>

                <div className="videoimpact-card-content">
                  {/* <h3>{card.number}</h3> */}

                  <h4>{card.title}</h4>

                  <p>{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}

        <div className="videoimpact-right">
          <div className="videoimpact-image-wrapper">
            <img
              src={familyImage}
              alt="Indian Family"
              className="videoimpact-image"
            />

            {/* Floating Badge */}

            <div className="videoimpact-floating">
              <div className="videoimpact-floating-icon">
                <ShieldCheck size={20} />
              </div>

              <div>
                <h5>Trusted Service </h5>

               
              </div>
            </div>

            {/* Bottom Blue Wave */}

            <svg
              className="videoimpact-wave"
              viewBox="0 0 1440 220"
              preserveAspectRatio="none"
            >
              <path
                fill="url(#videoimpactGradient)"
                d="M0,120L80,133.3C160,147,320,173,480,170.7C640,168,800,136,960,128C1120,120,1280,136,1360,144L1440,152L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
              />

              <defs>
                <linearGradient
                  id="videoimpactGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#1D4ED8" />

                  <stop offset="50%" stopColor="#2563EB" />

                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoImpact;
