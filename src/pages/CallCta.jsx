import {
  PhoneCall,
  User,
  Mail,
  Smartphone,
  BriefcaseBusiness,
  MessageSquare,
} from "lucide-react";
import { useRef, useState } from "react";
import ReCAPTCHAModule from "react-google-recaptcha";
const ReCAPTCHA = ReCAPTCHAModule.default || ReCAPTCHAModule;
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY;


const CallCTA = () => {
  const [confirmationMessage, setConfirmationMessage] = useState("");
  const [captchaValue, setCaptchaValue] = useState(null);
  const [captchaError, setCaptchaError] = useState("");
  const recaptchaRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    location: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  // const [confirmationMessage, setConfirmationMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }
    if (!formData.location.trim()) {
      newErrors.location = "Location is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;
    if (!captchaValue) {
      setCaptchaError("Please verify that you are not a robot.");
      return;
    }

    const phoneNumber = "919585585555"; // Country code +91

    const message = `*New Chit Fund Registration Enquiry*

Dear Sir/Madam,

I am interested in knowing more about the chit schemes offered by SelvaValam Chits Private Limited.

Please contact me and share the available chit plans, registration process, required documents, and other relevant details.

------------------------------
*My Details*
------------------------------
Name: ${formData.name}
Email: ${formData.email}
Mobile: ${formData.mobile}
Location: ${formData.location}

Message:
${formData.message}

Thank you.
I look forward to hearing from you.`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");

    const customerName = formData.name || "Customer";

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
      mobile: "",
      location: "",
      message: "",
    });

    setErrors({});

    setCaptchaValue(null);
    setCaptchaError("");


    if (recaptchaRef.current) {
      recaptchaRef.current.reset();
    }
  };





  return (
    <section className="call-cta">
      <div className="call-cta__shape call-cta__shape--one"></div>
      <div className="call-cta__shape call-cta__shape--two"></div>
      <div className="call-cta__shape call-cta__shape--three"></div>

      <div className="call-cta__container">
        <div className="call-cta__content">
          <span className="call-cta__badge">Trusted Insurance Experts</span>

          <h2 className="call-cta__title">
            Your Family Deserves Complete Protection
          </h2>

          <p className="call-cta__text">
            Build your savings with trusted chit fund plans designed to help you
            achieve your financial goals. Enjoy transparent operations, flexible
            contributions, and timely payouts backed by reliable customer
            support.
          </p>

          <div className="call-cta__features">
            <div className="call-cta__feature">
              <span className="call-cta__feature-dot"></span>
              24/7 Customer Support
            </div>

            <div className="call-cta__feature">
              <span className="call-cta__feature-dot"></span>
              Instant Claim Assistance
            </div>

            <div className="call-cta__feature">
              <span className="call-cta__feature-dot"></span>
              Award Winning Service
            </div>
          </div>
          <div className="call-cta__contact">
            <div className="call-cta__icon">
              <a
                href="https://wa.me/919585585555?text=Hi,%20I%20am%20interested%20in%20your%20services."
                className="call-cta__icon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
              >
                <PhoneCall size={28} />
              </a>
            </div>

            <div className="call-cta__contact-content">
              <span className="call-cta__label">Call Our Experts</span>

              <a
                href="https://wa.me/919585585555?text=Hi,%20I%20am%20interested%20in%20your%20services."
                className="call-cta__number"
                target="_blank"
                rel="noopener noreferrer"
              >
                +919585585555
              </a>
            </div>
          </div>
        </div>

        <div className="call-cta__form-card">
          <div className="call-cta__form-header">
            <h3>Book Free Consultation</h3>
            <p>Get a customized insurance quote within minutes.</p>
          </div>

          {isModalOpen && (
            <div
              className="call-cta__modal-overlay"
              role="dialog"
              aria-modal="true"
              onClick={() => setIsModalOpen(false)}
            >
              <div className="call-cta__modal" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="call-cta__modal-close"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close thank you message"
                >
                  ×
                </button>
                <div className="call-cta__success-icon">✓</div>
                <h4>Thank You!</h4>
                <p>{confirmationMessage}</p>
              </div>
            </div>
          )}

          <form className="call-cta__form" autoComplete="off" onSubmit={handleSubmit}>
            <div className="call-cta__form-grid">
              <div className="call-cta__field">
                <User className="call-cta__field-icon" size={18} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="call-cta__input"
                  data-lpignore="true"
                  data-form-type="other"
                  autoComplete="off"
                />
                {errors.name && <p className="error">{errors.name}</p>}
              </div>

              <div className="call-cta__field">
                <Mail className="call-cta__field-icon" size={18} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="call-cta__input"
                  data-lpignore="true"
                  data-form-type="other"
                  autoComplete="new-password"
                />
                {errors.email && <p className="error">{errors.email}</p>}
              </div>

              <div className="call-cta__field">
                <Smartphone className="call-cta__field-icon" size={18} />
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Your Mobile"
                  className="call-cta__input"
                  data-lpignore="true"
                  data-form-type="other"
                  autoComplete="new-password"
                />
                {errors.mobile && <p className="error">{errors.mobile}</p>}
              </div>

              <div className="call-cta__field">
                <BriefcaseBusiness className="call-cta__field-icon" size={18} />
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="call-cta__input"
                  placeholder="Location"
                />
                {errors.location && <p className="error">{errors.location}</p>}
              </div>
            </div>

            <div className="call-cta__field call-cta__field--textarea">
              <MessageSquare className="call-cta__field-icon" size={18} />
              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="call-cta__textarea"
                autoComplete="off"
              >
              </textarea>
              {errors.message && <p className="error">{errors.message}</p>}
            </div>
            <ReCAPTCHA
              sitekey={RECAPTCHA_SITE_KEY}
              ref={recaptchaRef}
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

            {captchaError && <p className="error">{captchaError}</p>}

            <button type="submit" className="call-cta__button">
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CallCTA;
