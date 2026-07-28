import { CheckCircle, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import aboutimg from '../Asset/IMG-20260710-WA0364.jpg'

function Aboutmain(){


return(
<div>
  <section className="section-about-preview">
        <div className="about-container">
          <div className="about-preview-grid">
            <div className="about-preview-content">
              <span className="section-label">About Us</span>
              <h2>Your Trusted Partner in <span className="highlight">Financial Growth</span></h2>
              <p>
                Selvavalam Chits Private Limited offers safe, transparent, and government-registered chit fund services. Our goal is to provide secure savings, quick disbursal, fair auctions, 
                and trusted financial support with digital convenience and reliable customer service.
              </p>
              <div className="about-features">
                <div className="about-feature">
                  <CheckCircle size={20} />
                  <span>Government Registered</span>
                </div>
                <div className="about-feature">
                  <CheckCircle size={20} />
                  <span>Transparent Auctions</span>
                </div>
                <div className="about-feature">
                  <CheckCircle size={20} />
                  <span>Quick Disbursements</span>
                </div>
              </div>
              <Link to="/about" className="btn btn-primary">
                Know More <ChevronRight size={20} />
              </Link>
            </div>
            <div className="about-preview-images">
              <div className="about-image-main">
                <img src={aboutimg} />
              </div>
              <div className="about-experience-badge">
                <span className="experience-years">Trust &</span>
                <span className="experience-text">Transparent</span>
              </div>
            </div>
          </div>
        </div>
      </section>

</div>

)

}
export default Aboutmain;