import { ShieldCheck, ArrowRight, Handshake, LockKeyhole } from "lucide-react";

const Whymembertrust = () => {
  const trustData = [
    {
      id: 1,
      icon: ShieldCheck,
      title: "Transparent & Fair Operations",
      description: "Every chit scheme is managed with complete transparency",
    },
    {
      id: 2,
      icon: Handshake,
      title: "Timely Financial Support",
      description:
        "Our efficient processes ensure members receive their funds on time.",
    },
    {
      id: 3,
      icon: LockKeyhole,
      title: "Legal and secure operations.",
      description:
        "Operate with complete legal compliance and secure financial.",
    },
  ];

  return (
    <section className="whymembertrust">
      <div className="whymembertrust-container">
        <div className="whymembertrust-wrapper">
          {/* Left Side */}

          <div className="whymembertrust-left">
            <span className="whymembertrust-badge">Why Member TrustUs!</span>

            <h2 className="whymembertrust-title">
              Why Thousands of Members Trust
              <br />
              Our Chit Fund
            </h2>

            <p className="whymembertrust-description">
              Our commitment is built on transparency, integrity, and customer
              satisfaction. We believe that every member deserves a safe and
              reliable financial partner to help achieve their personal and
              business goals.
            </p>

            <button className="whymembertrust-btn">Explore More</button>
          </div>

          {/* Right Side */}

          <div className="whymembertrust-right">
            <div className="whymembertrust-grid">
              {trustData.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.id}
                    className={`whymembertrust-card ${
                      index === 1 ? "whymembertrust-card-middle" : ""
                    }`}
                  >
                    <div className="whymembertrust-icon">
                      <Icon size={55} strokeWidth={2.2} />
                    </div>

                    <div className="whymembertrust-content">
                      <h3 className="whymembertrust-card-title">
                        {item.title}
                      </h3>

                      <p className="whymembertrust-card-description">
                        {item.description}
                      </p>

                      <a href="/" className="whymembertrust-link">
                        Read More
                        <ArrowRight size={18} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Whymembertrust;
