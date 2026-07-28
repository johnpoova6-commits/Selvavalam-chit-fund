import {
  ArrowRight,
  Users,
  Handshake,
  Star,
  TrendingUp,
  PlayCircle,
  Play,
  Pause,
} from "lucide-react";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import video from '../Asset/Mainvideo/video1.mp4'

const Hero = () => {
  const navigate = useNavigate();
  const navigatetoPlans = () => {
    navigate("/plans");
  };

  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleVideo = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };


  const scrollToHowItWorks = () => {
     navigate("/mission");
  };


  return (
    <section className="Hero">
      <div className="Hero-container">
        {/* ================= Left Side ================= */}
        <div className="Hero-left">
          {/* Badge */}
          <div
            className="Hero-badge"
            onClick={() => navigate("/plans")}
            style={{ cursor: "pointer" }}
          >
            <span className="Hero-dot"></span>
            <span>✦ New Chit Plans Available</span>
          </div>

          {/* Heading */}
          <h1 className="Hero-title">
            Secure Your Financial<br></br>
            <span className="Hero-highlight">Future With Chit</span>
            <br />
            Funds
          </h1>

          {/* Description */}
          <p className="Hero-description">
            Save smarter with SELVAVALAM Chit Funds — trusted, transparent, and
            SEBI-regulated schemes designed to help you build wealth every
            month. Join a scheme today.
          </p>

          {/* Buttons */}
          <div className="Hero-buttons">
            <button className="Hero-primaryBtn" onClick={navigatetoPlans}>
              <span>Explore Chit Plans</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </button>

            <button className="Hero-secondaryBtn" onClick={scrollToHowItWorks}>
              <PlayCircle size={18} strokeWidth={2} />
              <span>Our Mission</span>
            </button>
          </div>

          {/* Stats */}
          <div className="Hero-stats">
            <div className="Hero-stat">
              <div className="Hero-icon">
                <Handshake size={20} />
              </div>
              <div>
                <h4>50+ Tie-ups</h4>
                <span>Business Partners</span>
              </div>
            </div>

            <div className="Hero-stat-divider"></div>

            <div className="Hero-stat">
              <div className="Hero-icon">
                <Users size={20} />
              </div>
              <div>
                <h4>200+ Members</h4>
                <span>Active Subscribers</span>
              </div>
            </div>

            <div className="Hero-stat-divider"></div>

            <div className="Hero-stat">
              <div className="Hero-icon">
                <Star size={20} />
              </div>
              <div>
                <h4>4.9★ Rating</h4>
                <span>Customer Trust</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= Right Side ================= */}
        <div className="Hero-right">
          <div className="Hero-card">
            {/* Floating Top */}
            <div className="Hero-topBadge">
              <div className="Hero-avatarGroup">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
                  alt="Member"
                />

                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
                  alt="Member"
                />

                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face"
                  alt="Member"
                />
              </div>

              <div className="Hero-topText">
                <h4>200+ Members</h4>
                <span>Actively Saving</span>
              </div>
            </div>

            <div className="Hero-videoWrapper">
             
              <video
                ref={videoRef}
                className="Hero-video"
                src={video}
                // muted
                loop
                playsInline
              />
              <button
                className={`Hero-playBtn ${isPlaying ? "playing" : ""}`}
                onClick={toggleVideo}
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? (
                  <Pause size={26} fill="currentColor" />
                ) : (
                  <Play
                    size={26}
                    fill="currentColor"
                    style={{ marginLeft: "4px" }}
                  />
                )}
              </button>
            </div>

            <div className="Hero-bottomBadge">
              <div className="Hero-bookCircle">
                <TrendingUp size={22} />
              </div>

              <div
                className="Hero-bottomText"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/plans")}
              >
                <h4>Chit Plans</h4>
                <span>Available Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
