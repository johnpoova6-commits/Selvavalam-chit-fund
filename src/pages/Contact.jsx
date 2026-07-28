import { useRef, useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  HelpCircle,
  CheckCircle,
  MessageCircle,
} from "lucide-react";

import "./Contact.css";
// import Seo from "../components/Seo";

import ReCAPTCHAModule from "react-google-recaptcha";
const ReCAPTCHA = ReCAPTCHAModule.default || ReCAPTCHAModule;
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;


const Contact = () => {
  // const isSmallScreen = window.innerWidth <= 320;
  const recaptchaRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [confirmationMessage, setConfirmationMessage] = useState("");
  const [captchaValue, setCaptchaValue] = useState(null);
  const [captchaError, setCaptchaError] = useState("");
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const updateScreenSize = () => {
      setIsSmallScreen(window.innerWidth <= 320);
    };

    updateScreenSize(); // initial value

    window.addEventListener("resize", updateScreenSize);

    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);


  const validateForm = () => {
    let newErrors = {};

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Mobile (10 digits India)
    const mobileRegex = /^[0-9]{10}$/;
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!mobileRegex.test(formData.mobile)) {
      newErrors.mobile = "Enter valid 10-digit mobile number";
    }

    // Email (optional but if entered must be valid)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Enter valid email address";
    }

    // Message
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };



  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }
    if (!captchaValue) {
      setCaptchaError("Please verify that you are not a robot.");
      return;
    }

    const phoneNumber = "919585585555";

    const message = `*New Chit Fund Registration Enquiry*

Dear Sir/Madam,

I am interested in knowing more about the chit schemes offered by SelvaValam Chits Private Limited.

Please contact me and share the available chit plans, registration process, required documents, and other relevant details.

------------------------------
*My Details*
------------------------------

Full Name: ${formData.name}
Mobile: ${formData.mobile}
Email: ${formData.email || "Not Provided"}
Message:
${formData.message}

Thank you.
I look forward to hearing from you.`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");

    const customerName = formData.name.trim() || "Customer";
    const thankYouText = `Dear ${customerName},

Thank you for contacting us.

Your enquiry has been received successfully.

Our team will contact you shortly.

📞 +91 81222 44944
📞 +91 81222 55955
Thank you for choosing SelvaValam Chits!`;

    setConfirmationMessage(thankYouText);
    setSubmitted(true);

    setFormData({
      name: "",
      mobile: "",
      email: "",
      message: "",
    });

    setErrors({});
    setCaptchaValue(null);
    setCaptchaError("");
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9585585555",
      link: "https://wa.me/919585585555",
    },
    {
      icon: Mail,
      label: "Email",
      value: "selvavalamchits@gmail.com",
      link: "mailto:selvavalamchits@gmail.com",
    },
    {
      icon: MapPin,
      label: "Address",
      value:
        "Bharathidasan Nagar, Lotus Furniture Opposite, Vellapalayam, Gobi-638476",
      link: "https://www.google.com/maps/search/?api=1&query=Bharathidasan+Nagar%2C+Lotus+Furniture+Opposite%2C+Vellapalayam%2C+Gobi-638476",
    },
    {
      icon: Clock,
      label: "Working Hours",
      value: "Mon - Sat: 9:00 AM - 6:00 PM",
      link: null,
    },
  ];

  const faqs = [
    {
      q: "How can I join a chit group?",
      a: "You can visit our Plans page, select your preferred plan and submit an inquiry form.",
    },
    {
      q: "What documents are needed?",
      a: "Basic KYC documents like ID proof, address proof, and photographs are required.",
    },
    {
      q: "How do I make payments?",
      a: "Payments can be made via UPI, bank transfer, or cash at our office.",
    },
  ];

  return (
    <div className="contact-page">

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero-content">
            <h2>
              Contact <span className="highlight">Us</span>
            </h2>
            <p>We're here to help you with all your queries</p>
          </div>
        </div>
      </section>

      {/* Get in Touch Section */}
      <section className="section get-in-touch">
        <div className="container">
          <div className="touch-grid">
            <div className="touch-content">
              <span className="section-label">Get in Touch</span>
              <h2>
                We'd Love to <span className="highlight">Hear From You</span>
              </h2>
              <p>
                Have questions about our chit plans? Need assistance with your
                account? Our dedicated team is here to help you every step of
                the way.
              </p>
              <p>
                Whether you're a new member looking to join or an existing
                member with queries, feel free to reach out to us through any of
                the channels below.
              </p>
              <div className="quick-contact">
                <a href="https://wa.me/919585585555?text=Hi,%20I%20am%20interested%20in%20your%20Chit%20Fund%20plans."
                  target="_blank"
                  rel="noopener noreferrer" className="whatsapp-btn">
                  <MessageCircle size={24} />
                  <div>

                    <span>Whatsapp</span>
                  </div>
                </a>
              </div>
            </div>
            <div className="touch-image">
              <img
                src="https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Customer support"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}

      <section className="section contact-info-section">
        <div className="container">
          <div className="section-title">
            <h2>
              Contact <span className="highlight">Information</span>
            </h2>
            <p>Reach us through any of these channels</p>
          </div>

          <div className="contact-cards">
            {contactInfo.map((item, index) => (
              <div key={index} className="contact-card">
                {/* Clickable Icon */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-icon"
                >
                  <item.icon size={24} />
                </a>

                {/* Contact Details */}
                <div className="contact-details">
                  <span className="contact-label">{item.label}</span>

                  <a
                    href={item.link}
                    rel="noopener noreferrer"
                    target="_blank"

                    className="contact-value"
                  >
                    {item.value}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section form-section">
        <div className="container">
          <div className="form-grid">
            {/* ================= INFO BOX ================= */}
            <div className="form-info">
              <span className="section-label">Send Message</span>

              <h2>
                Send Us a <span className="highlight">Message</span>
              </h2>

              <p>
                Fill out the form and our team will get back to you within 24
                hours. We're committed to providing prompt responses.
              </p>

              <div className="form-benefits">
                <div className="form-benefit">
                  <CheckCircle size={20} />
                  <span>Quick Response</span>
                </div>

                <div className="form-benefit">
                  <CheckCircle size={20} />
                  <span>Dedicated Support</span>
                </div>

                <div className="form-benefit">
                  <CheckCircle size={20} />
                  <span>Expert Guidance</span>
                </div>
              </div>
            </div>

            {/* ================= FORM BOX ================= */}
            <div className="form-wrapper">
              {submitted ? (
                <div className="success-modal-overlay" role="dialog" aria-modal="true">
                  <div className="success-modal">
                    <button
                      type="button"
                      className="success-modal-close"
                      onClick={() => setSubmitted(false)}
                      aria-label="Close success message"
                    >
                      ×
                    </button>
                    <CheckCircle size={48} />
                    <h3>Thank You!</h3>
                    <p
                      className="success-modal-text"
                      style={{ whiteSpace: "pre-line" }}
                    >
                      {confirmationMessage}
                    </p>


                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="contact-form"
                  name="contact-form"
                  autoComplete="off"
                >
                  {/* NAME */}
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="contact-name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Enter your name" data-lpignore="true"
                      data-form-type="other"
                      autoComplete="off"
                    />
                    {errors.name && (
                      <span className="error">{errors.name}</span>
                    )}
                  </div>

                  {/* ROW */}
                  <div className="form-row">
                    {/* MOBILE */}
                    <div className="form-group">
                      <label>Mobile Number *</label>
                      <input
                        type="tel"
                        name="contact-mobile"
                        value={formData.mobile}
                        onChange={(e) =>
                          setFormData({ ...formData, mobile: e.target.value })

                        }
                        placeholder="Your mobile number" data-lpignore="true"
                        data-form-type="other"
                        autoComplete="new-password"
                      />
                      {errors.mobile && (
                        <span className="error">{errors.mobile}</span>
                      )}
                    </div>

                    {/* EMAIL */}
                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="contact-email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="Your email" data-lpignore="true"
                        data-form-type="other"
                        autoComplete="new-password"
                      />
                      {errors.email && (
                        <span className="error">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  {/* MESSAGE */}
                  <div className="form-group">
                    <label>Message *</label>
                    <textarea
                      rows="5"
                      name="contact-message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="How can we help you?"
                    />
                    {errors.message && (
                      <span className="error">{errors.message}</span>
                    )}
                  </div>

                  <div className="contactuse">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      // size={isSmallScreen ? "compact" : "normal"}
                      sitekey={RECAPTCHA_SITE_KEY}
                      onChange={(value) => {
                        setCaptchaValue(value);
                        setCaptchaError("");
                      }}
                      onExpired={() => {
                        setCaptchaValue(null);
                        setCaptchaError("Verification expired.");
                      }}
                      onErrored={() => {
                        setCaptchaValue(null);
                        setCaptchaError("Verification failed.");
                      }}
                    />
                  </div>

                  {captchaError && <p className="error">{captchaError}</p>}

                  {/* BUTTON */}
                  <button type="submit" className="btn btn-primary submit-btn">
                    Send  <Send size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* Branch Location Section */}

      {/* FAQ Help Section */}
      <section className="section faq-help-section">
        <div className="container">
          <div className="section-title">
            <h2>
              Need <span className="highlight">Help?</span>
            </h2>
            <p>Quick answers to common questions</p>
          </div>

          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-card">
                <HelpCircle size={24} />
                <h4>{faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="help-cta">
            <p>Still have questions?</p>
            <a href="https://wa.me/919585585555?text=Hi,%20I%20am%20interested%20in%20your%20Chit%20Fund%20plans."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary">
              Whatsapp <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
