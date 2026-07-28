import React, { useRef, useState } from "react";
import {
  Play,
  Star,
  MapPin,
  CirclePlay,
  Home,
  GraduationCap,
  TrendingUp,
  Camera,
  Pause,
} from "lucide-react";

import { videoTestimonials } from "./VideoData";
import videosuess from "../Asset/Suessstory/sucess-review.png";
import VideoImpact from "./Videoimpact";

const VideoFeedPack = () => {
  const [playingVideo, setPlayingVideo] = useState(null);
  const videoRefs = useRef([]);

  const successCards = [
    {
      id: 1,
      icon: <Home />,
      title: (
        <>
          Buy Your
          <br />
          Dream Home
        </>
      ),
      description:
        "Receive timely financial support to make your dream home a reality without long loan approval processes.",
      iconClass: "home-icon",
    },
    {
      id: 2,
      icon: <GraduationCap />,
      title: (
        <>
          Education
          <br />
          Planning
        </>
      ),
      description:
        "Support your children's higher education expenses with disciplined savings and reliable payouts.",
      iconClass: "education-icon",
    },
    {
      id: 3,
      icon: <TrendingUp />,
      title: (
        <>
          Grow Your
          <br />
          Business
        </>
      ),
      description:
        "Expand your business, purchase equipment, or increase working capital with confidence.",
      iconClass: "business-icon",
    },
  ];


  const toggleVideo = (index) => {
  const video = videoRefs.current[index];

  if (!video) return;

  if (video.paused) {
    video.play();
    setPlayingVideo(index);
  } else {
    video.pause();
    setPlayingVideo(null);
  }
};

  return (
    <div>
      <section className="videosucess-story-section">
        {/* Background Glow */}
        <div className="videosucess-story-glow-green"></div>
        <div className="videosucess-story-glow-blue"></div>

        <div className="videosucess-story-container">
          {/* LEFT IMAGE AREA */}
          <div className="videosucess-story-image-wrapper">
            <img
              src={videosuess}
              alt="Indian family success story"
              className="videosucess-story-image"
            />
          </div>

          {/* RIGHT CONTENT AREA */}
          <div className="videosucess-story-content">
            {/* Badge */}

            <div className="videosucess-story-badge">
              <span className="videosucess-story-badge-icon">
                <Camera size={18} />
              </span>

              <span>SUCCESS STORIES</span>
            </div>

            {/* Heading */}

            <h2 className="videosucess-story-heading">
              Real Success Stories
              <br />
              That <span>Inspire Confidence</span>
            </h2>

            {/* Description */}

            <p className="videosucess-story-description">
              Every member has a unique financial journey. Through disciplined
              monthly contributions and transparent chit fund management,
              members achieve important life goals like purchasing homes,
              funding higher education, handling medical emergencies, and
              building financial independence through trust, transparency, and
              long-term relationships.
            </p>

            {/* Feature Cards */}

            <div className="videosucess-story-cards">
              {successCards.map((card) => (
                <div className="videosucess-story-card" key={card.id}>
                  <div
                    className={`videosucess-story-card-icon ${card.iconClass}`}
                  >
                    {card.icon}
                  </div>

                  <h3 className="videosucess-story-card-title">{card.title}</h3>

                  <p className="videosucess-story-card-description">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="videofeedpack-section">
        {/* Background Decoration */}
        <div className="videofeedpack-bg-left"></div>
        <div className="videofeedpack-bg-right"></div>

        <div className="videofeedpack-container">
          {/* Header */}
          <div className="videofeedpack-header">
            <div className="videofeedpack-badge">
              <CirclePlay size={18} strokeWidth={2} />
              <span>VIDEO TESTIMONIALS</span>
            </div>

            <h2 className="videofeedpack-heading">
              Trusted by Thousands of
              <span> Happy Members</span>
            </h2>

            <p className="videofeedpack-subtitle">
              Hear directly from our valued members as they share how our chit
              fund helped them achieve their financial goals with confidence and
              transparency.
            </p>
          </div>

          {/* Grid */}
          <div className="videofeedpack-grid">
            {videoTestimonials.map((item) => (
              <div className="videofeedpack-card" key={item.id}>
                {/* Thumbnail */}
              

                {/* </div> */}

                {/* <div className="videofeedpack-thumb">
                  {playingVideo === item.id ? (
                    <video
                      className="videofeedpack-video"
                      src={item.video}
                      controls
                      autoPlay
                      playsInline
                    />
                  ) : (
                    <>
                   

                      <div className="videofeedpack-overlay">
                        <button
                          className="videofeedpack-play"
                          onClick={() => setPlayingVideo(item.id)}
                        >
                          <Play size={28} fill="currentColor" />
                        </button>
                      </div>
                    </>
                  )}
                </div> */}
                          <div className="videofeedpack-thumb">
            <video
              ref={(el) => (videoRefs.current[item.id] = el)}
              className="videofeedpack-video"
              src={item.video}
              playsInline
              controls={false}
              preload="metadata"
              onEnded={() => setPlayingVideo(null)}
            />

            <div className="videofeedpack-overlay">
              <button
                className="videofeedpack-play"
                onClick={() => toggleVideo(item.id)}
              >
                {playingVideo === item.id ? (
                  <Pause size={28} fill="currentColor" />
                ) : (
                  <Play size={28} fill="currentColor" />
                )}
              </button>
            </div>
          </div>

                {/* Content */}
                <div className="videofeedpack-content">
                  {/* Stars */}
                  <div className="videofeedpack-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={16}
                        fill="currentColor"
                        strokeWidth={1.8}
                      />
                    ))}
                  </div>

                  {/* Review */}
                  <p className="videofeedpack-review">"{item.review}"</p>

                  {/* Footer */}
                  <div className="videofeedpack-footer">
                    <div className="videofeedpack-name">{item.name}</div>

                    <div className="videofeedpack-location">
                      <MapPin size={15} strokeWidth={2} />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Button */}
          <div className="videofeedpack-button-wrap">
            <button className="videofeedpack-button">
              <CirclePlay size={20} strokeWidth={2} />
              <span>View More Testimonials</span>
            </button>
          </div>
        </div>
      </section>

      <VideoImpact />
    </div>
  );
};

export default VideoFeedPack;
