import { useState } from "react";
import { useParams } from "react-router-dom";
import SavingsHero from "./Savingshero";
// import Seo from "../components/Seo";

const plans = [
  {
    id: 1,
    amount: "₹1,00,000",
    monthly: "₹4000",
    duration: "25 Months",
    members: "25",
  },
  {
    id: 2,
    amount: "₹2,00,000",
    monthly: "₹8,000",
    duration: "25 Months",
    members: "25",
  },
  {
    id: 3,
    amount: "₹3,00,000",
    monthly: "₹12,000",
    duration: "25 Months",
    members: "25",
  },
  {
    id: 4,
    amount: "₹5,00,000",
    monthly: "₹20,000",
    duration: "25 Months",
    members: "25",
  },
  {
    id: 5,
    amount: "₹10,00,000",
    monthly: "₹40,000",
    duration: "25 Months",
    members: "25",
  },
  {
    id: 6,
    amount: "₹25,00,000",
    monthly: "₹1,00,000",
    duration: "25 Months",
    members: "25",
  },
  {
    id: 7,
    amount: "₹50,00,000",
    monthly: "₹2,00,000",
    duration: "25 Months",
    members: "25",
  },
  {
    id: 8,
    amount: "₹1,000,0000",
    monthly: "₹4,00,000",
    duration: "25 Months",
    members: "25",
  },
];

const PlanDetail = () => {
  const { id } = useParams();

  const advantages = [
    {
      icon: "fa-shield-alt",
      title: "Secure Savings",
      description:
        "Your contributions stay protected with transparent and reliable fund handling.",
    },
    {
      icon: "fa-money-bill-wave",
      title: "Quick Fund Access",
      description:
        "Access your required amount faster with a simple and flexible chit cycle.",
    },
    {
      icon: "fa-users",
      title: "Community Support",
      description:
        "Join a trusted network of members who value financial discipline and growth.",
    },
    {
      icon: "fa-handshake",
      title: "Trusted Management",
      description:
        "Enjoy smooth operations backed by clear processes and dependable support.",
    },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
  });

  const [errors, setErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmationMessage, setConfirmationMessage] = useState("");

  const plan = plans.find((item) => item.id === Number(id));

  if (!plan) {
    return <h2>Plan Not Found</h2>;
  }

  const sendWhatsApp = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const message = `Dear Sir/Madam,

I hope you are doing well.

I would like to know more about the chit schemes offered by SelvaValam Chits Private Limited. Kindly share the available chit plans, registration process, required documents, and other relevant details.
Please let me know how I can proceed with the registration.

My Details:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Location: ${formData.location}

Selected Plan:
Plan Value: ${plan.amount}
Monthly Contribution: ${plan.monthly}
Duration: ${plan.duration}
Members: ${plan.members}

Looking forward to your response.

Thank you.`;

    window.open(
      `https://wa.me/919585585555?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    const customerName = formData.name.trim() || "Customer";
    const thankYouText = `Dear ${customerName},

Thank you for contacting us.

Your enquiry has been received successfully.

Our team will contact you shortly.

📞 +91 81222 44944
📞 +91 81222 55955

Thank you for choosing SelvaValam Chits!`;

    setConfirmationMessage(thankYouText);
    setIsModalOpen(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      location: "",
    });

    setErrors({});
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  return (
    <>
      {/* <Seo
        title={`${plan.amount} Chit Plan`}
        description={`View detailed information about the ${plan.amount} chit fund plan, monthly contribution, duration, and member benefits.`}
        keywords={`${plan.amount} chit plan, chit fund plan details, monthly savings plan`}
      /> */}

      <div className="pd-page">
        {isModalOpen && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.65)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
              padding: "20px",
            }}
            role="dialog"
            aria-modal="true"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              style={{
                background: "#fff",
                borderRadius: "12px",
                maxWidth: "520px",
                width: "100%",
                padding: "24px",
                boxShadow: "0 12px 40px rgba(0,0,0,0.2)",
                position: "relative",
                textAlign: "center",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close thank you message"
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "12px",
                  border: "none",
                  background: "transparent",
                  fontSize: "24px",
                  cursor: "pointer",
                }}
              >
                ×
              </button>
              <h3 style={{ marginBottom: "12px", color: "#1f2937" }}>
                Thank You!
              </h3>
              <p
                style={{
                  whiteSpace: "pre-line",
                  lineHeight: 1.7,
                  color: "#374151",
                  margin: 0,
                }}
              >
                {confirmationMessage}
              </p>
            </div>
          </div>
        )}
        <section className="pd-hero">
          <div className="pd-shell pd-hero-inner">
            <div className="pd-eyebrow">Chit Plan Ledger</div>

            <div className="pd-hero-top">
              <div>
                <h1 className="pd-hero-title">
                  <span className="pd-hero-amount">{plan.amount}</span> Chit
                  Plan
                </h1>
                <p className="pd-hero-sub">
                  Complete information about this chit fund plan — contribution
                  schedule, auction terms, and how your maturity value is built.
                </p>
              </div>

              <a href="#pd-apply-section" className="pd-hero-cta">
                <i className="fas fa-arrow-right"></i> Apply For This Plan
              </a>
            </div>

            <div className="pd-hero-strip">
              <div className="pd-hero-stat">
                <div className="pd-hero-stat-label">Monthly</div>
                <div className="pd-hero-stat-value">{plan.monthly}</div>
              </div>
              <div className="pd-hero-stat">
                <div className="pd-hero-stat-label">Duration</div>
                <div className="pd-hero-stat-value">{plan.duration}</div>
              </div>
              <div className="pd-hero-stat">
                <div className="pd-hero-stat-label">Members</div>
                <div className="pd-hero-stat-value">{plan.members}</div>
              </div>
              <div className="pd-hero-stat">
                <div className="pd-hero-stat-label">Auction</div>
                <div className="pd-hero-stat-value">Monthly</div>
              </div>
            </div>
          </div>
        </section>

        {/* PLAN INFO + HOW IT WORKS */}
        <section className="pd-section">
          <div className="pd-shell">
            <div className="pd-section-head">
              <div>
                <h2 className="pd-section-title">Plan Details</h2>
              </div>
            </div>

            <div className="pd-grid-2 pd-plan-detail-grid">
              <div className="pd-ledger pd-plan-summary-card">
                <div className="pd-ledger-head pd-plan-summary-head">
                  <div>
                    <span className="pd-plan-label">Plan Information</span>
                    <h3>Chit Fund Overview</h3>
                  </div>
                  <i className="fas fa-file-invoice-dollar"></i>
                </div>

                <div className="pd-plan-meta">
                  <div>
                    <strong>Chit Value</strong>
                    <span>{plan.amount}</span>
                  </div>
                  <div>
                    <strong>Monthly</strong>
                    <span>{plan.monthly}</span>
                  </div>
                  <div>
                    <strong>Duration</strong>
                    <span>{plan.duration}</span>
                  </div>
                  <div>
                    <strong>Members</strong>
                    <span>{plan.members}</span>
                  </div>
                </div>

                <ul className="pd-ledger-rows pd-plan-list">
                  <li>
                    <span>Auction Frequency</span>
                    <span>Monthly</span>
                  </li>
                  <li>
                    <span>Foreman Commission</span>
                    <span>As per company rules</span>
                  </li>
                  <li>
                    <span>Eligibility</span>
                    <span>Full KYC Required</span>
                  </li>
                  <li>
                    <span>Payment Mode</span>
                    <span>Bank / UPI / Cash / Card</span>
                  </li>
                  <li>
                    <span>Price Amount</span>
                    <span>Via monthly auction</span>
                  </li>
                  <li>
                    <span>Maturity Value</span>
                    <span>Full chit value</span>
                  </li>
                </ul>
              </div>

              <div className="pd-plan-right">
                <div className="pd-card pd-card-split pd-card-process">
                  <h3>
                    <i className="fas fa-cogs"></i>How This Plan Works
                  </h3>
                  <ol className="pd-process">
                    <li>Join the chit group</li>
                    <li>Pay monthly installment</li>
                    <li>Participate in monthly auctions</li>
                    <li>Receive lump sum amount when selected</li>
                    <li>Continue installments until maturity</li>
                    <li>Get final benefits at completion</li>
                  </ol>
                </div>

                <div className="pd-card pd-card-split pd-card-benefits">
                  <h3>
                    <i className="fas fa-award"></i>Plan Benefits
                  </h3>
                  <ul className="pd-benefits pd-benefits-split">
                    <li>Higher lump sum access</li>
                    <li>Financial discipline</li>
                    <li>Flexible monthly savings</li>
                    <li>Transparent auction process</li>
                    <li>Better returns than normal savings</li>
                    <li>Ideal for business expansion</li>
                    <li>Emergency fund support</li>
                    <li>Trusted and secure management</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* APPLY */}
        <section className="pd-section" id="pd-apply-section">
          <div className="pd-shell">
            <div className="pd-section-head">
              <div>
                <h2 className="pd-section-title">Apply For This Plan</h2>
              </div>
            </div>

            <div className="pd-apply">
              <div className="pd-apply-grid">
                <div className="pd-apply-form-wrap">
                  <h3>Application Form</h3>
                  <p>We'll confirm your enquiry over WhatsApp.</p>

                  <form className="pd-form" onSubmit={sendWhatsApp} autoComplete="off">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                        
                      }
                       data-lpignore="true"
                      data-form-type="other"
                      autoComplete="new-password"
                    />
                    {errors.name && (
                      <small className="error">{errors.name}</small>
                    )}

                    <input
                      type="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      } 
                      data-lpignore="true"
                      data-form-type="other"
                      autoComplete="new-password"
                    />
                    {errors.email && (
                      <small className="error">{errors.email}</small>
                    )}

                    <input
                      type="text"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                       data-lpignore="true"
                      data-form-type="other"
                      autoComplete="new-password"
                    />
                    {errors.phone && (
                      <small className="error">{errors.phone}</small>
                    )}

                    <input type="text" value={plan.amount} readOnly />

                    <input
                      type="text"
                      placeholder="Location"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                       data-lpignore="true"
                      data-form-type="other"
                      autoComplete="new-password"
                    />
                    {errors.location && (
                      <small className="error">{errors.location}</small>
                    )}

                    <button type="submit" className="pd-btn">
                      Apply Now
                    </button>
                  </form>
                </div>

                <div className="pd-apply-side">
                  <h3>Why Choose This Plan?</h3>
                  <ul className="pd-tag-list">
                    <li>Salaried Employees</li>
                    <li>Small Business Owners</li>
                    <li>Self-Employed Professionals</li>
                    <li>Women Entrepreneurs</li>
                    <li>Family Savings Goals</li>
                    <li>Education Planning</li>
                    <li>Home Construction</li>
                    <li>Business Investment</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* section */}
        <SavingsHero />

        {/* ADVANTAGES */}
        <section className="pd-section">
          <div className="pd-shell">
            <div className="pd-section-head">
              <div>
                <h2 className="pd-section-title">Key Advantages</h2>
              </div>
            </div>

            <div className="pd-advantages">
              {advantages.map((item) => (
                <div className="pd-advantage" key={item.title}>
                  <div className="pd-advantage-icon">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default PlanDetail;
