import legalimg from "../Asset/financing options.jpg";
function Legal() {

  
  return (
    <div>
      <section className="legal-section">
        <div className="legal-container">
          {/* Left Side */}
          <div className="legal-image-side">
            <div className="legal-orbit orbit-1"></div>
            <div className="legal-orbit orbit-2"></div>
            <div className="legal-orbit orbit-3"></div>

            <div className="legal-floating-icon legal-icon-1">
              <i className="fa-solid fa-shield-halved"></i>
            </div>

            <div className="legal-floating-icon legal-icon-2">
              <i className="fa-solid fa-certificate"></i>
            </div>

            <div className="legal-floating-icon legal-icon-3">
              <i className="fa-solid fa-landmark"></i>
            </div>

            <div className="legal-glow"></div>

            <div className="legal-image-circle">
              <img src={legalimg} />
            </div>
          </div>

          {/* Right Side */}
          <div className="legal-content-side">
            <div className="legal-badge-row">
              <span>Trust</span>
              <span>•</span>
              <span>Transparency</span>
              <span>•</span>
              <span>Protection</span>
            </div>

            <h2 className="legal-heading">
              Legal <span>Information</span>
            </h2>

            <div className="legal-heading-line"></div>

            <p className="legal-description">
              We operate with complete transparency and legal compliance,
              ensuring every member enjoys secure participation, proper
              documentation, and full regulatory protection. Our commitment to
              ethical financial practices builds trust and confidence throughout
              your savings journey.
            </p>

            <div className="legal-feature-grid">
              <div className="legal-feature-card">
                <i className="fa-solid fa-building-shield"></i>
                <h4>Legally Registered</h4>
                <p>
                  Fully registered and operating under applicable regulations.
                </p>
              </div>

              <div className="legal-feature-card">
                <i className="fa-solid fa-file-contract"></i>
                <h4>Clear Documentation</h4>
                <p>Transparent agreements and legally verified documents.</p>
              </div>

              <div className="legal-feature-card">
                <i className="fa-solid fa-user-shield"></i>
                <h4>Member Protection</h4>
                <p>Secure processes designed to protect every participant.</p>
              </div>

              <div className="legal-feature-card">
                <i className="fa-solid fa-scale-balanced"></i>
                <h4>Ethical & Compliant</h4>
                <p>
                  Built on fair, responsible, and compliant financial practices.
                </p>
              </div>
            </div>

            <div className="legal-action-row"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
export default Legal;
